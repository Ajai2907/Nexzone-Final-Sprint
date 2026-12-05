
from pydantic import BaseModel
from typing import Optional


class IncidentCreate(BaseModel):
    incident_id: str
    title: str
    description: Optional[str] = None
    severity: str
    affected_service: str
    status: str = "detected"
    root_cause: Optional[str] = None
