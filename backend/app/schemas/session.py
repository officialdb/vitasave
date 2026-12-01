from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class CareSessionCreate(BaseModel):
    provider_name: str = Field(min_length=2, max_length=255)
    provider_specialty: str | None = Field(default=None, max_length=255)
    facility_name: str = Field(min_length=2, max_length=255)
    budget_cents: int = Field(ge=0)
    scheduled_at: datetime | None = None
    notes: str | None = None


class CareSessionUpdate(BaseModel):
    provider_name: str | None = Field(default=None, max_length=255)
    provider_specialty: str | None = Field(default=None, max_length=255)
    facility_name: str | None = Field(default=None, max_length=255)
    budget_cents: int | None = Field(default=None, ge=0)
    status: str | None = Field(default=None, max_length=32)
    scheduled_at: datetime | None = None
    notes: str | None = None


class CareSessionRead(BaseModel):
    id: str
    user_id: str
    provider_name: str
    provider_specialty: str | None = None
    facility_name: str
    status: str
    budget_cents: int
    amount_used_cents: int
    token_code: str | None = None
    token_expires_at: datetime | None = None
    started_at: datetime | None = None
    ended_at: datetime | None = None
    scheduled_at: datetime | None = None
    notes: str | None = None

    model_config = ConfigDict(from_attributes=True)


class SessionTokenRead(BaseModel):
    session_id: str
    token_code: str
    token_expires_at: datetime
    countdown_seconds: int
