import uuid

from sqlalchemy import (
    Column,
    String,
    Boolean,
    Numeric,
    TIMESTAMP
)

from sqlalchemy.dialects.postgresql import UUID

from sqlalchemy.sql import func

from sqlalchemy.orm import relationship

from app.db.database import Base


class Correspondent(Base):
    __tablename__ = "correspondents"

    id = Column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4
    )

    name = Column(
        String(100),
        nullable=False
    )
    current_balance = Column(
        Numeric(12, 2),
        nullable=False,
        default=0
    )
    daily_limit = Column(
        Numeric(12, 2),
        nullable=False
    )

    is_blocked = Column(
        Boolean,
        default=False
    )

    blocked_until = Column(
        TIMESTAMP,
        nullable=True
    )

    created_at = Column(
        TIMESTAMP,
        server_default=func.now()
    )

    withdrawals = relationship(
        "Withdrawal",
        back_populates="correspondent",
        cascade="all, delete"
    )

    failed_attempts = relationship(
        "FailedAttempt",
        back_populates="correspondent",
        cascade="all, delete"
    )