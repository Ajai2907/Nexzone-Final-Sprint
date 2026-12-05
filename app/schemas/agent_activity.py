
from pydantic import BaseModel
from typing import Optional


class AgentActivityCreate(BaseModel):
    incident_id: str
    agent_name: str
    activity: str
    status: str = "completed"
    input_data: Optional[str] = None
    output_data: Optional[str] = None
    evidence: Optional[str] = None
    confidence_score: Optional[int] = None

