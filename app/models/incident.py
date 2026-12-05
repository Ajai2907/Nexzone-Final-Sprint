
from sqlalchemy import Column, Integer, String, Text, DateTime  # pyright: ignore[reportMissingImports]
from sqlalchemy.sql import func  # pyright: ignore[reportMissingImports]

from app.database.connection import Base


class Incident(Base):
    __tablename__ = "incidents"

    id = Column(Integer, primary_key=True, index=True)

    incident_id = Column(
        String(50),
        unique=True,
        nullable=False,
        index=True
    )

    title = Column(String(200), nullable=False)

    description = Column(Text, nullable=True)

    severity = Column(String(20), nullable=False)

    affected_service = Column(String(100), nullable=False)

    status = Column(
        String(30),
        default="detected",
        nullable=False
    )

    root_cause = Column(Text, nullable=True)

    detected_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )
