
from fastapi import FastAPI, Depends, HTTPException
from pydantic import BaseModel
from datetime import datetime, timezone

from app.database.connection import Base, engine, get_db

from app.models.incident import Incident
from app.models.agent_activity import AgentActivity
from app.models.recovery_plan import RecoveryPlan
from app.models.recovery_approval import RecoveryApproval
from app.models.recovery_execution import RecoveryExecution

from app.schemas.incident import IncidentCreate
from app.schemas.agent_activity import AgentActivityCreate
from app.schemas.recovery_plan import RecoveryPlanCreate
INCIDENT_NOT_FOUND_DETAIL = "Incident not found"


class RecoveryExecutionCreate(BaseModel):
    incident_id: str
    recovery_plan_id: int


class RecoveryApprovalCreate(BaseModel):
    incident_id: str
    recovery_plan_id: int
    decision: str


# Create database tables
Base.metadata.create_all(bind=engine)


# Initialize FastAPI app
app = FastAPI(
    title="Project Sentinel API",
    description="AI-powered infrastructure monitoring and recovery platform",
    version="1.0.0"
)


# Root endpoint
@app.get("/")
def root():
    return {
        "project": "Project Sentinel",
        "message": "Sentinel Backend is running!",
        "status": "online"
    }


# Health check endpoint
@app.get("/health")
def health_check():
    return {"status": "healthy"}


# Create Incident
@app.post("/incidents")
def create_incident(
    incident: IncidentCreate,
    db = Depends(get_db)
):
    existing_incident = db.query(Incident).filter(
        Incident.incident_id == incident.incident_id
    ).first()

    if existing_incident:
        raise HTTPException(
            status_code=400,
            detail="Incident ID already exists"
        )

    new_incident = Incident(**incident.model_dump())

    db.add(new_incident)
    db.commit()
    db.refresh(new_incident)

    return {
        "message": "Incident created successfully",
        "incident_id": new_incident.incident_id,
        "title": new_incident.title,
        "status": new_incident.status
    }


# Create Agent Activity
@app.post("/agent-activities")
def create_agent_activity(
    activity: AgentActivityCreate,
    db = Depends(get_db)
):
    incident = db.query(Incident).filter(
        Incident.incident_id == activity.incident_id
    ).first()

    if not incident:
        raise HTTPException(
            status_code=404,
            detail=INCIDENT_NOT_FOUND_DETAIL
        )

    new_activity = AgentActivity(**activity.model_dump())

    db.add(new_activity)
    db.commit()
    db.refresh(new_activity)

    return {
        "message": "Agent activity recorded successfully",
        "activity_id": new_activity.id,
        "agent_name": new_activity.agent_name,
        "incident_id": new_activity.incident_id
    }


# Create Recovery Plan
@app.post("/recovery-plans")
def create_recovery_plan(
    plan: RecoveryPlanCreate,
    db = Depends(get_db)
):
    incident = db.query(Incident).filter(
        Incident.incident_id == plan.incident_id
    ).first()

    if not incident:
        raise HTTPException(
            status_code=404,
            detail=INCIDENT_NOT_FOUND_DETAIL
        )

    new_plan = RecoveryPlan(**plan.model_dump())

    db.add(new_plan)
    db.commit()
    db.refresh(new_plan)

    return {
        "message": "Recovery plan created successfully",
        "recovery_plan_id": new_plan.id,
        "incident_id": new_plan.incident_id,
        "recommended_action": new_plan.recommended_action,
        "confidence_score": new_plan.confidence_score,
        "risk_level": new_plan.risk_level,
        "status": new_plan.status
    }


# Create Recovery Approval
@app.post("/recovery-approvals")
def create_recovery_approval(
    approval: RecoveryApprovalCreate,
    db = Depends(get_db)
):
    # Check incident exists
    incident = db.query(Incident).filter(
        Incident.incident_id == approval.incident_id
    ).first()

    if not incident:
        raise HTTPException(
            status_code=404,
            detail=INCIDENT_NOT_FOUND_DETAIL
        )

    # Check recovery plan belongs to this incident
    recovery_plan = db.query(RecoveryPlan).filter(
        RecoveryPlan.id == approval.recovery_plan_id,
        RecoveryPlan.incident_id == approval.incident_id
    ).first()

    if not recovery_plan:
        raise HTTPException(
            status_code=404,
            detail="Recovery plan not found for this incident"
        )

    # Validate decision
    if approval.decision not in ["approved", "rejected"]:
        raise HTTPException(
            status_code=400,
            detail="Decision must be approved or rejected"
        )

    # Create approval record
    approval_data = approval.model_dump()

    if approval.decision == "approved":
        approval_data["approved_at"] = datetime.now(timezone.utc)

    new_approval = RecoveryApproval(**approval_data)

    db.add(new_approval)

    # Update recovery plan status
    recovery_plan.status = approval.decision

    db.commit()
    db.refresh(new_approval)

    return {
        "message": "Recovery approval recorded successfully",
        "approval_id": new_approval.id,
        "incident_id": new_approval.incident_id,
        "recovery_plan_id": new_approval.recovery_plan_id,
        "decision": new_approval.decision,
        "recovery_plan_status": recovery_plan.status
    }


# Create Recovery Execution
@app.post("/recovery-executions")
def create_recovery_execution(
    execution: RecoveryExecutionCreate,
    db = Depends(get_db)
):
    # Check incident exists
    incident = db.query(Incident).filter(
        Incident.incident_id == execution.incident_id
    ).first()

    if not incident:
        raise HTTPException(
            status_code=404,
            detail="Incident not found"
        )

    # Check recovery plan belongs to this incident
    recovery_plan = db.query(RecoveryPlan).filter(
        RecoveryPlan.id == execution.recovery_plan_id,
        RecoveryPlan.incident_id == execution.incident_id
    ).first()

    if not recovery_plan:
        raise HTTPException(
            status_code=404,
            detail="Recovery plan not found for this incident"
        )

    # Verify human approval
    approval = db.query(RecoveryApproval).filter(
        RecoveryApproval.incident_id == execution.incident_id,
        RecoveryApproval.recovery_plan_id == execution.recovery_plan_id,
        RecoveryApproval.decision == "approved"
    ).first()

    if not approval:
        raise HTTPException(
            status_code=403,
            detail="Recovery execution requires approval"
        )

    # Create execution record
    new_execution = RecoveryExecution(
        **execution.model_dump(),
        execution_status="pending"
    )

    db.add(new_execution)
    db.commit()
    db.refresh(new_execution)

    return {
        "message": "Recovery execution record created successfully",
        "execution_id": new_execution.id,
        "incident_id": new_execution.incident_id,
        "recovery_plan_id": new_execution.recovery_plan_id,
        "execution_status": new_execution.execution_status,
        "approval_verified": True
    }
# Get All Incidents
@app.get("/incidents")
def get_all_incidents(db = Depends(get_db)):
    incidents = db.query(Incident).all()

    return incidents
# Get All Agent Activities
@app.get("/agent-activities")
def get_all_agent_activities(db = Depends(get_db)):
    activities = db.query(AgentActivity).all()

    return activities
# Get All Recovery Plans
@app.get("/recovery-plans")
def get_all_recovery_plans(db = Depends(get_db)):
    plans = db.query(RecoveryPlan).all()
    return plans
# Get All Recovery Approvals
@app.get("/recovery-approvals")
def get_all_recovery_approvals(db = Depends(get_db)):
    approvals = db.query(RecoveryApproval).all()
    return approvals