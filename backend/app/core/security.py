from __future__ import annotations

from datetime import datetime, timedelta, timezone
from uuid import uuid4

from jose import jwt
from passlib.context import CryptContext

from app.core.config import settings

ALGORITHM = "HS256"
ACCESS_TOKEN_TYPE = "access"
REFRESH_TOKEN_TYPE = "refresh"

pwd_context = CryptContext(schemes=["pbkdf2_sha256"], deprecated="auto")


def hash_password(password: str) -> str:
    return pwd_context.hash(password)


def verify_password(password: str, hashed_password: str) -> bool:
    return pwd_context.verify(password, hashed_password)


def new_token_jti() -> str:
    return uuid4().hex


def create_token(
    subject: str,
    token_type: str,
    expires_delta: timedelta,
    *,
    jti: str | None = None,
    session_id: str | None = None,
) -> str:
    now = datetime.now(timezone.utc)
    payload: dict[str, object] = {
        "sub": subject,
        "type": token_type,
        "iat": int(now.timestamp()),
        "exp": int((now + expires_delta).timestamp()),
    }
    if jti is not None:
        payload["jti"] = jti
    if session_id is not None:
        payload["sid"] = session_id
    return jwt.encode(payload, settings.secret_key, algorithm=ALGORITHM)


def create_access_token(subject: str) -> str:
    expires_delta = timedelta(minutes=settings.access_token_expire_minutes)
    return create_token(subject, ACCESS_TOKEN_TYPE, expires_delta)


def create_refresh_token(subject: str, session_id: str, jti: str) -> str:
    expires_delta = timedelta(days=settings.refresh_token_expire_days)
    return create_token(subject, REFRESH_TOKEN_TYPE, expires_delta, jti=jti, session_id=session_id)


def decode_token(token: str) -> dict[str, object]:
    return jwt.decode(token, settings.secret_key, algorithms=[ALGORITHM])
