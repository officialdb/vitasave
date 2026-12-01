from sqlalchemy import Column, DateTime, ForeignKey, JSON, String, Text
from sqlalchemy.orm import relationship

from app.models.base import Base, TimestampMixin, UUIDPrimaryKeyMixin


class Caregiver(UUIDPrimaryKeyMixin, TimestampMixin, Base):
    __tablename__ = "caregivers"

    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), index=True, nullable=False)
    name = Column(String(255), nullable=False)
    relationship_type = Column(String(64), nullable=False)
    phone = Column(String(32), nullable=True)
    email = Column(String(255), nullable=True)
    access_level = Column(String(64), nullable=False, default="view_only")
    status = Column(String(32), nullable=False, default="invited")
    invited_at = Column(DateTime(timezone=True), nullable=True)
    responded_at = Column(DateTime(timezone=True), nullable=True)
    notes = Column(Text, nullable=True)
    audit_trail = Column(JSON, nullable=False, default=list)

    user = relationship("User", back_populates="caregivers")

