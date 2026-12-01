from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class ReferralCreate(BaseModel):
    from_provider_id: str | None = None
    to_provider_id: str | None = None
    from_provider_name: str = Field(min_length=2, max_length=255)
    to_provider_name: str = Field(min_length=2, max_length=255)
    service_name: str = Field(min_length=2, max_length=255)
    budget_impact_cents: int = Field(default=0, ge=0)
    notes: str | None = None


class ReferralUpdate(BaseModel):
    status: str | None = Field(default=None, max_length=32)
    notes: str | None = None


class ReferralRead(BaseModel):
    id: str
    user_id: str
    from_provider_id: str | None = None
    to_provider_id: str | None = None
    from_provider_name: str
    to_provider_name: str
    service_name: str
    status: str
    budget_impact_cents: int
    notes: str | None = None
    accepted_at: datetime | None = None
    declined_at: datetime | None = None
    fulfilled_at: datetime | None = None
    audit_trail: list[dict[str, object]] = Field(default_factory=list)

    model_config = ConfigDict(from_attributes=True)

