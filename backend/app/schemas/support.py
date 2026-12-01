from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class SupportTicketCreate(BaseModel):
    topic: str = Field(min_length=2, max_length=255)
    subject: str = Field(min_length=2, max_length=255)
    description: str = Field(min_length=10)
    priority: str = Field(default="normal", max_length=32)
    category: str = Field(default="general", max_length=64)


class SupportTicketRead(BaseModel):
    id: str
    user_id: str
    topic: str
    subject: str
    description: str
    priority: str
    status: str
    category: str
    closed_at: datetime | None = None
    audit_trail: list[dict[str, object]] = Field(default_factory=list)

    model_config = ConfigDict(from_attributes=True)


class SupportFaqRead(BaseModel):
    title: str
    body: str


class SupportTopicRead(BaseModel):
    title: str
    description: str
