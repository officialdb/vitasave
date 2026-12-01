from datetime import datetime

from pydantic import BaseModel, ConfigDict


class NotificationPreferenceRead(BaseModel):
    id: str
    user_id: str
    in_app_enabled: bool
    push_enabled: bool
    email_enabled: bool
    sms_enabled: bool
    marketing_enabled: bool

    model_config = ConfigDict(from_attributes=True)


class NotificationPreferenceUpdate(BaseModel):
    in_app_enabled: bool | None = None
    push_enabled: bool | None = None
    email_enabled: bool | None = None
    sms_enabled: bool | None = None
    marketing_enabled: bool | None = None


class NotificationRead(BaseModel):
    id: str
    user_id: str
    title: str
    body: str
    category: str
    is_read: bool
    read_at: datetime | None = None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
