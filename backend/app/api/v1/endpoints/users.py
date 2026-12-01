from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.deps import get_current_user, get_db
from app.models.auth_session import AuthSession
from app.models.user import User
from app.schemas.user import UserRead, UserUpdate

router = APIRouter()


@router.get("/me", response_model=UserRead)
def read_current_user(current_user: User = Depends(get_current_user)) -> User:
    return current_user


@router.patch("/me", response_model=UserRead)
def update_current_user(
    payload: UserUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> User:
    if payload.full_name is not None:
        current_user.full_name = payload.full_name.strip() or None
    if payload.phone_number is not None:
        normalized_phone = payload.phone_number.strip() or None
        if normalized_phone:
            existing_phone = db.scalar(select(User).where(User.phone_number == normalized_phone, User.id != current_user.id))
            if existing_phone is not None:
                raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Phone number is already in use")
        current_user.phone_number = normalized_phone
    if payload.pin_hash is not None:
        current_user.pin_hash = payload.pin_hash

    db.commit()
    db.refresh(current_user)
    return current_user


@router.get("/me/profile", response_model=UserRead)
def read_current_user_profile(current_user: User = Depends(get_current_user)) -> User:
    return current_user


@router.get("/me/settings", response_model=UserRead)
def read_current_user_settings(current_user: User = Depends(get_current_user)) -> User:
    return current_user


@router.delete("/me")
def delete_account(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> dict[str, str]:
    # Revoke all sessions
    db.query(AuthSession).where(
        AuthSession.user_id == current_user.id,
        AuthSession.revoked_at.is_(None),
    ).update({"revoked_at": datetime.now(timezone.utc)})

    # Soft delete: deactivate the user
    current_user.is_active = False
    db.commit()

    return {"message": "Account deleted"}
