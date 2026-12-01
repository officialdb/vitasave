from sqlalchemy import Column, DateTime, ForeignKey, Integer, JSON, String, Text
from sqlalchemy.orm import relationship

from app.models.base import Base, TimestampMixin, UUIDPrimaryKeyMixin


class Referral(UUIDPrimaryKeyMixin, TimestampMixin, Base):
    __tablename__ = "referrals"

    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), index=True, nullable=False)
    from_provider_id = Column(String(36), ForeignKey("providers.id", ondelete="SET NULL"), nullable=True)
    to_provider_id = Column(String(36), ForeignKey("providers.id", ondelete="SET NULL"), nullable=True)
    from_provider_name = Column(String(255), nullable=False)
    to_provider_name = Column(String(255), nullable=False)
    service_name = Column(String(255), nullable=False)
    status = Column(String(32), nullable=False, default="pending")
    budget_impact_cents = Column(Integer, nullable=False, default=0)
    notes = Column(Text, nullable=True)
    accepted_at = Column(DateTime(timezone=True), nullable=True)
    declined_at = Column(DateTime(timezone=True), nullable=True)
    fulfilled_at = Column(DateTime(timezone=True), nullable=True)
    audit_trail = Column(JSON, nullable=False, default=list)

    user = relationship("User", back_populates="referrals")
    from_provider = relationship("Provider", foreign_keys=[from_provider_id])
    to_provider = relationship("Provider", foreign_keys=[to_provider_id])

