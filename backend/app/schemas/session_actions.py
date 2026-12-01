from datetime import datetime

from pydantic import BaseModel


class RescheduleRequest(BaseModel):
    scheduled_at: datetime
