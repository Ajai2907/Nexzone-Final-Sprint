
from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, func  # pyright: ignore[reportMissingImports]
from app.database.connection import Base


from pydantic import BaseModel
from typing import Optional


class RecoveryExecutionCreate(BaseModel):
    incident_id: str
    recovery_plan_id: int
    executed_by: Optional[str] = None
    execution_logs: Optional[str] = None
    result: Optional[str] = None

class RecoveryExecution(Base):
    __tablename__ = "recovery_executions"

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

    executed_by = Column(String(100), nullable=True)

    execution_status = Column(
        String(30),
        default="pending",
        nullable=False
    )

    execution_logs = Column(Text, nullable=True)

    result = Column(Text, nullable=True)

    started_at = Column(DateTime(timezone=True), nullable=True)

    completed_at = Column(DateTime(timezone=True), nullable=True)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )
