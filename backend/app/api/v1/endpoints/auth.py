from datetime import datetime, timedelta, timezone

from fastapi import APIRouter, Depends, HTTPException, status
from jose import JWTError
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.deps import get_db
from app.core.security import create_access_token, create_refresh_token, decode_token, hash_password, new_token_jti, verify_password
from app.models.auth_session import AuthSession
from app.models.notification import Notification, NotificationPreference
from app.models.user import User
from app.models.wallet import Wallet
from app.schemas.auth import LoginRequest, LogoutRequest, RefreshRequest, RegisterRequest, TokenPair, PasswordResetRequest, PasswordResetConfirmRequest
from app.schemas.user import UserRead

router = APIRouter()


def _normalize_email(email: str) -> str:
    return email.strip().lower()


def _build_token_pair(db: Session, user: User, request: RegisterRequest | LoginRequest) -> TokenPair:
    now = datetime.now(timezone.utc)
    refresh_jti = new_token_jti()
    session = AuthSession(
        user_id=user.id,
        refresh_jti=refresh_jti,
        device_name=request.device_name,
        user_agent=request.user_agent,
        ip_address=request.ip_address,
        expires_at=now + timedelta(days=settings.refresh_token_expire_days),
    )
    db.add(session)
    db.flush()

    access_token = create_access_token(user.id)
    refresh_token = create_refresh_token(user.id, session.id, refresh_jti)
    return TokenPair(
        access_token=access_token,
        refresh_token=refresh_token,
        user=UserRead.model_validate(user),
    )


@router.post("/register", response_model=TokenPair, status_code=status.HTTP_201_CREATED)
def register(payload: RegisterRequest, db: Session = Depends(get_db)) -> TokenPair:
    email = _normalize_email(payload.email)
    existing_user = db.scalar(select(User).where(User.email == email))
    if existing_user is not None:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Email is already registered")

    user = User(
        email=email,
        full_name=payload.full_name,
        phone_number=payload.phone_number,
        hashed_password=hash_password(payload.password),
    )
    db.add(user)
    db.flush()

    db.add(Wallet(user_id=user.id))
    db.add(NotificationPreference(user_id=user.id))
    db.add(
        Notification(
            user_id=user.id,
            title="Welcome to VitaSave",
            body="Your account is ready. You can now explore savings, wallet, and care features.",
            category="system",
        )
    )
    db.flush()

    token_pair = _build_token_pair(db, user, payload)
    db.commit()
    return token_pair


@router.post("/login", response_model=TokenPair)
def login(payload: LoginRequest, db: Session = Depends(get_db)) -> TokenPair:
    email = _normalize_email(payload.email)
    user = db.scalar(select(User).where(User.email == email))
    if user is None or not verify_password(payload.password, user.hashed_password):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid email or password")

    token_pair = _build_token_pair(db, user, payload)
    db.commit()
    return token_pair


@router.post("/refresh", response_model=TokenPair)
def refresh_token(payload: RefreshRequest, db: Session = Depends(get_db)) -> TokenPair:
    try:
        token_payload = decode_token(payload.refresh_token)
    except JWTError as exc:  # pragma: no cover - jose raises multiple token exceptions
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid refresh token") from exc

    if token_payload.get("type") != "refresh":
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid refresh token")

    subject = token_payload.get("sub")
    refresh_jti = token_payload.get("jti")
    if not isinstance(subject, str) or not isinstance(refresh_jti, str):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid refresh token")

    session = db.scalar(
        select(AuthSession).where(
            AuthSession.user_id == subject,
            AuthSession.refresh_jti == refresh_jti,
            AuthSession.revoked_at.is_(None),
        )
    )
    if session is None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Refresh session expired")

    now = datetime.now(timezone.utc)
    expires_at = session.expires_at if session.expires_at.tzinfo is not None else session.expires_at.replace(tzinfo=timezone.utc)
    if expires_at <= now:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Refresh session expired")

    user = db.get(User, subject)
    if user is None or not user.is_active:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User not found")

    session.refresh_jti = new_token_jti()
    session.expires_at = now + timedelta(days=settings.refresh_token_expire_days)
    db.flush()
    db.commit()

    return TokenPair(
        access_token=create_access_token(user.id),
        refresh_token=create_refresh_token(user.id, session.id, session.refresh_jti),
        user=UserRead.model_validate(user),
    )


@router.post("/logout")
def logout(payload: LogoutRequest, db: Session = Depends(get_db)) -> dict[str, str]:
    if not payload.refresh_token:
        return {"message": "logout user"}

    try:
        token_payload = decode_token(payload.refresh_token)
    except Exception as exc:  # pragma: no cover - jose raises multiple token exceptions
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid refresh token") from exc

    if token_payload.get("type") != "refresh":
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid refresh token")

    subject = token_payload.get("sub")
    refresh_jti = token_payload.get("jti")
    if not isinstance(subject, str) or not isinstance(refresh_jti, str):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid refresh token")

    session = db.scalar(
        select(AuthSession).where(
            AuthSession.user_id == subject,
            AuthSession.refresh_jti == refresh_jti,
            AuthSession.revoked_at.is_(None),
        )
    )
    if session is not None:
        session.revoked_at = datetime.now(timezone.utc)
        db.commit()

    return {"message": "logout user"}


@router.post("/password-reset/request")
def request_password_reset(payload: PasswordResetRequest, db: Session = Depends(get_db)) -> dict[str, str]:
    email = _normalize_email(payload.email)
    user = db.scalar(select(User).where(User.email == email))

    # Always return success to prevent email enumeration
    if user is None:
        return {"message": "If an account with that email exists, a reset code has been sent."}

    # Generate a short-lived reset token (15 minutes)
    now = datetime.now(timezone.utc)
    reset_token = create_access_token(user.id)  # Re-use access token with 15 min expiry

    # In production: send email with reset_token. For now, just log it.
    # TODO: integrate email service
    print(f"PASSWORD RESET TOKEN for {email}: {reset_token}")

    return {"message": "If an account with that email exists, a reset code has been sent."}


@router.post("/password-reset/confirm")
def confirm_password_reset(payload: PasswordResetConfirmRequest, db: Session = Depends(get_db)) -> dict[str, str]:
    try:
        token_payload = decode_token(payload.reset_token)
    except Exception as exc:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid or expired reset token") from exc

    subject = token_payload.get("sub")
    exp = token_payload.get("exp")
    if not isinstance(subject, str):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid reset token")

    # Check expiry (15 minutes)
    now = datetime.now(timezone.utc).timestamp()
    if isinstance(exp, (int, float)) and now > exp:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Reset token expired")

    user = db.get(User, subject)
    if user is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")

    user.hashed_password = hash_password(payload.new_password)
    # Revoke all existing sessions for security
    db.execute(
        select(AuthSession).where(
            AuthSession.user_id == subject,
            AuthSession.revoked_at.is_(None),
        )
    )
    # Mark all sessions as revoked
    for session in db.scalars(
        select(AuthSession).where(
            AuthSession.user_id == subject,
            AuthSession.revoked_at.is_(None),
        )
    ):
        session.revoked_at = datetime.now(timezone.utc)

    db.commit()
    return {"message": "Password has been reset successfully"}
