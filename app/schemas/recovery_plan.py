
from pydantic import BaseModel
from typing import Optional


class RecoveryPlanCreate(BaseModel):
    incident_id: str
    recommended_action: str
    reasoning: Optional[str] = None
    confidence_score: int
    risk_level: str
    approval_required: str = "yes"
    status: str = "proposed"