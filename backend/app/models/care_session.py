from sqlalchemy import Column, DateTime, ForeignKey, Integer, String, Text
from sqlalchemy.orm import relationship

from app.models.base import Base, TimestampMixin, UUIDPrimaryKeyMixin


class CareSession(UUIDPrimaryKeyMixin, TimestampMixin, Base):
    __tablename__ = "care_sessions"

    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), index=True, nullable=False)
    provider_name = Column(String(255), nullable=False)
    provider_specialty = Column(String(255), nullable=True)
    facility_name = Column(String(255), nullable=False)
    status = Column(String(32), nullable=False, default="scheduled")
    budget_cents = Column(Integer, nullable=False, default=0)
    amount_used_cents = Column(Integer, nullable=False, default=0)
    token_code = Column(String(32), unique=True, index=True, nullable=True)
    token_expires_at = Column(DateTime(timezone=True), nullable=True)
    started_at = Column(DateTime(timezone=True), nullable=True)
    ended_at = Column(DateTime(timezone=True), nullable=True)
    scheduled_at = Column(DateTime(timezone=True), nullable=True)
    notes = Column(Text, nullable=True)

    user = relationship("User", back_populates="care_sessions")
