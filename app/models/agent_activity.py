
from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, func  # type: ignore

from app.database.connection import Base


class AgentActivity(Base):
    __tablename__ = "agent_activities"

    id = Column(Integer, primary_key=True, index=True)

    incident_id = Column(
        String(50),
        ForeignKey("incidents.incident_id"),
        nullable=False,
        index=True
    )

    agent_name = Column(String(100), nullable=False)

    activity = Column(String(200), nullable=False)

    status = Column(String(30), default="completed")

    input_data = Column(Text, nullable=True)

    output_data = Column(Text, nullable=True)

    evidence = Column(Text, nullable=True)

    confidence_score = Column(Integer, nullable=True)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )
