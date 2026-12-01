from sqlalchemy import Column, DateTime, ForeignKey, JSON, String, Text
from sqlalchemy.orm import relationship

from app.models.base import Base, TimestampMixin, UUIDPrimaryKeyMixin


class SupportTicket(UUIDPrimaryKeyMixin, TimestampMixin, Base):
    __tablename__ = "support_tickets"

    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), index=True, nullable=False)
    topic = Column(String(255), nullable=False)
    subject = Column(String(255), nullable=False)
    description = Column(Text, nullable=False)
    priority = Column(String(32), nullable=False, default="normal")
    status = Column(String(32), nullable=False, default="open")
    category = Column(String(64), nullable=False, default="general")
    closed_at = Column(DateTime(timezone=True), nullable=True)
    audit_trail = Column(JSON, nullable=False, default=list)

    user = relationship("User", back_populates="support_tickets")

