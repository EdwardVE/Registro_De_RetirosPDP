import uuid

from sqlalchemy import (
    Column,
    Text,
    TIMESTAMP,
    ForeignKey
)

from sqlalchemy.dialects.postgresql import UUID

from sqlalchemy.sql import func

from sqlalchemy.orm import relationship

from app.db.database import Base


class FailedAttempt(Base):
    __tablename__ = "failed_attempts"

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

    reason = Column(
        Text,
        nullable=False
    )

    attempted_at = Column(
        TIMESTAMP,
        server_default=func.now()
    )

    correspondent = relationship(
        "Correspondent",
        back_populates="failed_attempts"
    )