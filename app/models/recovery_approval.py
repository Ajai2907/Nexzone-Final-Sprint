
from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, func  # type: ignore[reportMissingImports]

from app.database.connection import Base


class RecoveryApproval(Base):
    __tablename__ = "recovery_approvals"

    id = Column(Integer, primary_key=True, index=True)

    incident_id = Column(
        String(50),
        ForeignKey("incidents.incident_id"),
        nullable=False,
        index=True
    )

    recovery_plan_id = Column(
        Integer,
        ForeignKey("recovery_plans.id"),
        nullable=False
    )

    approved_by = Column(String(100), nullable=True)

    decision = Column(
        String(20),
        default="pending",
        nullable=False
    )

    comments = Column(Text, nullable=True)

    approved_at = Column(
        DateTime(timezone=True),
        nullable=True
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )
