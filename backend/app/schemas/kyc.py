from datetime import date, datetime

from pydantic import BaseModel, ConfigDict, Field


class KycTier1Request(BaseModel):
    identity_number: str = Field(min_length=6, max_length=32)
    document_name: str | None = Field(default=None, max_length=255)


class KycTier2Request(BaseModel):
    bvn: str = Field(min_length=6, max_length=32)
    date_of_birth: date
    address: str = Field(min_length=5)
    document_type: str = Field(min_length=3, max_length=255)
    document_name: str | None = Field(default=None, max_length=255)


class KycProfileRead(BaseModel):
    id: str
    user_id: str
    tier: int
    status: str
    nin: str | None = None
    bvn: str | None = None
    date_of_birth: date | None = None
    address: str | None = None
    document_type: str | None = None
    document_name: str | None = None
    submitted_at: datetime | None = None
    verified_at: datetime | None = None
    rejected_at: datetime | None = None
    rejection_reason: str | None = None

    model_config = ConfigDict(from_attributes=True)


class KycStatusResponse(BaseModel):
    profile: KycProfileRead
    next_step: str
    tier_label: str
