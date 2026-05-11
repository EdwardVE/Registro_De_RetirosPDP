from uuid import UUID
from datetime import datetime

from pydantic import BaseModel


class FailedAttemptResponse(BaseModel):
    id: UUID

    correspondent_id: UUID

    reason: str

    attempted_at: datetime

    class Config:
        from_attributes = True