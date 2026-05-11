from datetime import datetime, time, timedelta

from sqlalchemy.orm import Session
from sqlalchemy import func

from fastapi import HTTPException

from app.models.correspondent import Correspondent
from app.models.withdrawal import Withdrawal
from app.models.failed_attempt import FailedAttempt
from app.schemas.withdrawal import WithdrawalCreate


MIN_AMOUNT = 10_000
MAX_AMOUNT = 1_000_000

MAX_DAILY_OPERATIONS = 100

BLOCK_TIME_MINUTES = 10

MAX_FAILED_ATTEMPTS = 3

START_HOUR = time(7, 0)
END_HOUR = time(19, 0)

def validate_schedule():

    current_time = datetime.now().time()

    if not (START_HOUR <= current_time <= END_HOUR):

        raise HTTPException(
            status_code=400,
            detail="Transacciones permitidas solo entre 7AM y 7PM"
        )
def validate_amount(amount):

    if amount < MIN_AMOUNT or amount > MAX_AMOUNT:

        raise HTTPException(
            status_code=400,
            detail=f"Monto permitido entre {MIN_AMOUNT} y {MAX_AMOUNT}"
        )    
def validate_balance(
    correspondent,
    amount
):

    if correspondent.current_balance < amount:

        raise HTTPException(
            status_code=400,
            detail="Saldo insuficiente"
        )
def validate_block(correspondent):

    if correspondent.is_blocked:

        if correspondent.blocked_until:

            if correspondent.blocked_until > datetime.now():

                raise HTTPException(
                    status_code=403,
                    detail="Corresponsal temporalmente bloqueado"
                )

            else:
                correspondent.is_blocked = False
                correspondent.blocked_until = None
def validate_daily_limit(
    db: Session,
    correspondent_id,
    amount,
    daily_limit
):

    total_today = db.query(
        func.coalesce(func.sum(Withdrawal.amount), 0)
    ).filter(
        Withdrawal.correspondent_id == correspondent_id,
        Withdrawal.status == "APPROVED",
        func.date(Withdrawal.attempted_at) == datetime.now().date()
    ).scalar()

    if total_today + amount > daily_limit:

        raise HTTPException(
            status_code=400,
            detail="Límite diario excedido"
        )
def validate_daily_operations(
    db: Session,
    correspondent_id
):

    total_operations = db.query(
        func.count(Withdrawal.id)
    ).filter(
        Withdrawal.correspondent_id == correspondent_id,
        func.date(Withdrawal.attempted_at) == datetime.now().date()
    ).scalar()

    if total_operations >= MAX_DAILY_OPERATIONS:

        raise HTTPException(
            status_code=400,
            detail="Máximo de operaciones diarias alcanzado"
        )
def register_failed_attempt(
    db: Session,
    correspondent_id,
    reason
):

    failed_attempt = FailedAttempt(
        correspondent_id=correspondent_id,
        reason=reason
    )

    db.add(failed_attempt)

    db.commit()

    recent_attempts = db.query(
        FailedAttempt
    ).filter(
        FailedAttempt.correspondent_id == correspondent_id,
        FailedAttempt.attempted_at >= datetime.now() - timedelta(minutes=10)
    ).count()

    if recent_attempts >= MAX_FAILED_ATTEMPTS:

        correspondent = db.query(
            Correspondent
        ).filter(
            Correspondent.id == correspondent_id
        ).first()

        correspondent.is_blocked = True

        correspondent.blocked_until = datetime.now() + timedelta(
            minutes=BLOCK_TIME_MINUTES
        )

        db.commit()


def create_withdrawal(
    db: Session,
    withdrawal_data: WithdrawalCreate
):

    correspondent = db.query(
        Correspondent
    ).filter(
        Correspondent.id == withdrawal_data.correspondent_id
    ).first()

    if not correspondent:

        raise HTTPException(
            status_code=404,
            detail="Corresponsal no encontrado"
        )

    try:

        # validate_schedule()

        validate_amount(withdrawal_data.amount)

        validate_balance(correspondent, withdrawal_data.amount)

        validate_block(correspondent)

        validate_daily_limit(
            db,
            correspondent.id,
            withdrawal_data.amount,
            correspondent.daily_limit
        )

        validate_daily_operations(
            db,
            correspondent.id
        )

        new_withdrawal = Withdrawal(
            correspondent_id=withdrawal_data.correspondent_id,
            amount=withdrawal_data.amount,
            status="APPROVED",
            channel=withdrawal_data.channel
        )

        db.add(new_withdrawal)

        correspondent.current_balance -= withdrawal_data.amount
        
        db.commit()

        db.refresh(new_withdrawal)

        return new_withdrawal

    except HTTPException as error:


        failed_withdrawal = Withdrawal(
            correspondent_id=withdrawal_data.correspondent_id,
            amount=withdrawal_data.amount,
            status="REJECTED",
            failure_reason=error.detail,
            channel=withdrawal_data.channel
        )

        db.add(failed_withdrawal)

        db.commit()

        register_failed_attempt(
            db,
            withdrawal_data.correspondent_id,
            error.detail
        )

        raise error