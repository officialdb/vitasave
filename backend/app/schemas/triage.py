from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class TriageSessionCreate(BaseModel):
    concern: str = Field(min_length=3)
    location: str | None = Field(default=None, max_length=255)
    consent_given: bool = True


class TriageSessionUpdate(BaseModel):
    concern: str | None = Field(default=None, min_length=3)
    location: str | None = Field(default=None, max_length=255)
    facility_name: str | None = Field(default=None, max_length=255)
    status: str | None = Field(default=None, max_length=32)


class TriageMessageCreate(BaseModel):
    message: str = Field(min_length=1)
    sender: str = Field(default="user", max_length=16)


class TriageMessageRead(BaseModel):
    id: str
    triage_session_id: str
    sender: str
    message: str
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class TriageSessionRead(BaseModel):
    id: str
    user_id: str
    status: str
    concern: str | None = None
    urgency: str
    result_title: str | None = None
    result_summary: str | None = None
    recommended_action: str | None = None
    consent_given: bool
    started_at: datetime | None = None
    completed_at: datetime | None = None
    facility_name: str | None = None
    location: str | None = None
    messages: list[TriageMessageRead] = Field(default_factory=list)

    model_config = ConfigDict(from_attributes=True)


class TriageRecommendationRead(BaseModel):
    triage_id: str
    urgency: str
    title: str
    summary: str
    recommended_action: str
    nearby_facilities: list[dict[str, str]] = Field(default_factory=list)
