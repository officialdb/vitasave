from sqlalchemy import Boolean, Column, Float, Integer, JSON, String, Text

from app.models.base import Base, TimestampMixin, UUIDPrimaryKeyMixin


class Provider(UUIDPrimaryKeyMixin, TimestampMixin, Base):
    __tablename__ = "providers"

    name = Column(String(255), nullable=False, index=True)
    category = Column(String(64), nullable=False, index=True)
    specialty = Column(String(255), nullable=True)
    description = Column(Text, nullable=True)
    address = Column(String(255), nullable=True)
    city = Column(String(128), nullable=True)
    distance_km = Column(Float, nullable=True)
    rating = Column(Float, nullable=False, default=4.8)
    review_count = Column(Integer, nullable=False, default=0)
    badge = Column(String(64), nullable=True)
    is_verified = Column(Boolean, nullable=False, default=True)
    accepts_vitasave = Column(Boolean, nullable=False, default=True)
    phone = Column(String(32), nullable=True)
    hours = Column(String(255), nullable=True)
    specialties = Column(JSON, nullable=False, default=list)
    services = Column(JSON, nullable=False, default=list)
    facilities = Column(JSON, nullable=False, default=list)
    coverage = Column(JSON, nullable=False, default=list)
    reviews = Column(JSON, nullable=False, default=list)

