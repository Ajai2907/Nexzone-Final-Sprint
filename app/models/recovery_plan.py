
from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, func  # type: ignore

from app.database.connection import Base


class RecoveryPlan(Base):
    __tablename__ = "recovery_plans"

    id = Column(Integer, primary_key=True, index=True)

    incident_id = Column(
        String(50),
        ForeignKey("incidents.incident_id"),
        nullable=False,
        index=True
    )

    recommended_action = Column(String(200), nullable=False)

    reasoning = Column(Text, nullable=True)

    confidence_score = Column(Integer, nullable=False)

    risk_level = Column(String(20), nullable=False)

    approval_required = Column(
        String(10),
        default="yes",
        nullable=False
    )

    status = Column(
        String(30),
        default="proposed",
        nullable=False
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )
