from sqlalchemy import Boolean, Column, DateTime, ForeignKey, String, Text
from sqlalchemy.orm import relationship

from app.models.base import Base, TimestampMixin, UUIDPrimaryKeyMixin


class TriageSession(UUIDPrimaryKeyMixin, TimestampMixin, Base):
    __tablename__ = "triage_sessions"

    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), index=True, nullable=False)
    status = Column(String(32), nullable=False, default="draft")
    concern = Column(Text, nullable=True)
    urgency = Column(String(32), nullable=False, default="unknown")
    result_title = Column(String(255), nullable=True)
    result_summary = Column(Text, nullable=True)
    recommended_action = Column(Text, nullable=True)
    consent_given = Column(Boolean, nullable=False, default=False)
    started_at = Column(DateTime(timezone=True), nullable=True)
    completed_at = Column(DateTime(timezone=True), nullable=True)
    facility_name = Column(String(255), nullable=True)
    location = Column(String(255), nullable=True)

    user = relationship("User", back_populates="triage_sessions")
    messages = relationship("TriageMessage", back_populates="session", cascade="all, delete-orphan")


class TriageMessage(UUIDPrimaryKeyMixin, TimestampMixin, Base):
    __tablename__ = "triage_messages"

    triage_session_id = Column(String(36), ForeignKey("triage_sessions.id", ondelete="CASCADE"), index=True, nullable=False)
    sender = Column(String(16), nullable=False)
    message = Column(Text, nullable=False)

    session = relationship("TriageSession", back_populates="messages")
