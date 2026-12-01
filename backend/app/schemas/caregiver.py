from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class CaregiverCreate(BaseModel):
    name: str = Field(min_length=2, max_length=255)
    relationship_type: str = Field(min_length=2, max_length=64)
    phone: str | None = Field(default=None, max_length=32)
    email: str | None = Field(default=None, max_length=255)
    access_level: str = Field(default="view_only", max_length=64)
    notes: str | None = None


class CaregiverUpdate(BaseModel):
    name: str | None = Field(default=None, max_length=255)
    relationship_type: str | None = Field(default=None, max_length=64)
    phone: str | None = Field(default=None, max_length=32)
    email: str | None = Field(default=None, max_length=255)
    access_level: str | None = Field(default=None, max_length=64)
    status: str | None = Field(default=None, max_length=32)
    notes: str | None = None


class CaregiverRead(BaseModel):
    id: str
    user_id: str
    name: str
    relationship_type: str
    phone: str | None = None
    email: str | None = None
    access_level: str
    status: str
    invited_at: datetime | None = None
    responded_at: datetime | None = None
    notes: str | None = None
    audit_trail: list[dict[str, object]] = Field(default_factory=list)

    model_config = ConfigDict(from_attributes=True)
