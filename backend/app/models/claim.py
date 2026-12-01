from sqlalchemy import Column, Date, DateTime, ForeignKey, Integer, JSON, String, Text
from sqlalchemy.orm import relationship

from app.models.base import Base, TimestampMixin, UUIDPrimaryKeyMixin


class Claim(UUIDPrimaryKeyMixin, TimestampMixin, Base):
    __tablename__ = "claims"

    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), index=True, nullable=False)
    provider_id = Column(String(36), ForeignKey("providers.id", ondelete="SET NULL"), index=True, nullable=True)
    provider_name = Column(String(255), nullable=False)
    service_name = Column(String(255), nullable=False)
    patient_name = Column(String(255), nullable=True)
    claim_number = Column(String(64), unique=True, index=True, nullable=False)
    amount_cents = Column(Integer, nullable=False, default=0)
    processing_fee_cents = Column(Integer, nullable=False, default=0)
    net_payout_cents = Column(Integer, nullable=False, default=0)
    status = Column(String(32), nullable=False, default="pending")
    authorization_status = Column(String(32), nullable=False, default="pending")
    date_of_service = Column(Date, nullable=True)
    processed_at = Column(DateTime(timezone=True), nullable=True)
    receipt_url = Column(String(512), nullable=True)
    notes = Column(Text, nullable=True)
    documents = Column(JSON, nullable=False, default=list)
    audit_trail = Column(JSON, nullable=False, default=list)

    user = relationship("User", back_populates="claims")
    provider = relationship("Provider")

