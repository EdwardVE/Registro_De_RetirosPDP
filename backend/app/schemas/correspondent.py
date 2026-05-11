from uuid import UUID
from decimal import Decimal
from datetime import datetime

from pydantic import BaseModel

class CorrespondentCreate(BaseModel):
    name: str
    daily_limit: Decimal
    current_balance: Decimal


class CorrespondentResponse(BaseModel):
    id: UUID
    name: str
    daily_limit: Decimal
    current_balance: Decimal
    is_blocked: bool
    blocked_until: datetime | None
    created_at: datetime

    class Config:
        from_attributes = True