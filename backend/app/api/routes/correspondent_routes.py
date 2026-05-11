from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.dependencies import get_db

from app.models.correspondent import Correspondent

from app.schemas.correspondent import (
    CorrespondentCreate,
    CorrespondentResponse
)

router = APIRouter(
    prefix="/correspondents",
    tags=["Correspondents"]
)

@router.post(
    "/",
    response_model=CorrespondentResponse
)
def create_correspondent(
    correspondent: CorrespondentCreate,
    db: Session = Depends(get_db)
):
    new_correspondent = Correspondent(
        name=correspondent.name,
        daily_limit=correspondent.daily_limit,
        current_balance=correspondent.current_balance
    )

    db.add(new_correspondent)

    db.commit()

    db.refresh(new_correspondent)

    return new_correspondent


@router.get(
    "/",
    response_model=list[CorrespondentResponse]
)
def get_correspondents(
    db: Session = Depends(get_db)
):
    correspondents = db.query(Correspondent).all()

    return correspondents