
from pydantic import BaseModel
from typing import Optional


class RecoveryApprovalCreate(BaseModel):
    incident_id: str
    recovery_plan_id: int
    approved_by: Optional[str] = None
    decision: str
    comments: Optional[str] = None
