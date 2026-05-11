from uuid import UUID
from decimal import Decimal
from datetime import datetime

from pydantic import BaseModel, Field



class WithdrawalCreate(BaseModel):
    correspondent_id: UUID

    amount: Decimal = Field(
        gt=0
    )

    channel: str



class WithdrawalResponse(BaseModel):
    id: UUID

    correspondent_id: UUID

    amount: Decimal

    status: str

    failure_reason: str | None

    channel: str

    attempted_at: datetime

    created_at: datetime

    class Config:
        from_attributes = True