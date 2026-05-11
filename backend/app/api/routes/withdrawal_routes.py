from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.dependencies import get_db

from app.services import withdrawal_service

from app.schemas.withdrawal import (
    WithdrawalCreate,
    WithdrawalResponse
)

router = APIRouter(
    prefix="/withdrawals",
    tags=["Withdrawals"]
)




@router.post(
    "/",
    response_model=WithdrawalResponse
)
def create_withdrawal(
    withdrawal: WithdrawalCreate,
    db: Session = Depends(get_db)
):
    return withdrawal_service.create_withdrawal(
        db,
        withdrawal
    )