from datetime import datetime
from uuid import uuid4

from sqlalchemy import Column, DateTime, String, func

from app.db.base import Base


class UUIDPrimaryKeyMixin:
    id = Column(String(36), primary_key=True, default=lambda: str(uuid4()))


class TimestampMixin:
    created_at = Column(
        DateTime(timezone=True),
        nullable=False,
        default=datetime.utcnow,
        server_default=func.now(),
    )
    updated_at = Column(
        DateTime(timezone=True),
        nullable=False,
        default=datetime.utcnow,
        server_default=func.now(),
        onupdate=datetime.utcnow,
    )


__all__ = ["Base", "UUIDPrimaryKeyMixin", "TimestampMixin"]
