import uuid

from sqlalchemy import (
    Column,
    String,
    Numeric,
    Text,
    TIMESTAMP,
    ForeignKey
)

from sqlalchemy.dialects.postgresql import UUID

from sqlalchemy.sql import func

from sqlalchemy.orm import relationship

from app.db.database import Base


class Withdrawal(Base):
    __tablename__ = "withdrawals"

    id = Column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4
    )

    correspondent_id = Column(
        UUID(as_uuid=True),
        ForeignKey("correspondents.id", ondelete="CASCADE"),
        nullable=False
    )

    amount = Column(
        Numeric(12, 2),
        nullable=False
    )

    status = Column(
        String(20),
        nullable=False
    )

    failure_reason = Column(
        Text,
        nullable=True
    )

    channel = Column(
        String(50),
        nullable=False
    )

    attempted_at = Column(
        TIMESTAMP,
        server_default=func.now()
    )

    created_at = Column(
        TIMESTAMP,
        server_default=func.now()
    )

    correspondent = relationship(
        "Correspondent",
        back_populates="withdrawals"
    )