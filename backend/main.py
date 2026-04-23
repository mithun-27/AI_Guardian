from fastapi import FastAPI, HTTPException, Depends
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
import uuid
from sqlalchemy.orm import Session
from backend.database import get_db, engine, Base
from backend.models import Action, Decision, Policy
from backend.risk_engine.evaluator import RiskEvaluator
from fastapi.middleware.cors import CORSMiddleware

# Initialize Database
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Guardian AI - Safety Supervisor")

# CORS setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Request/Response Schemas ---
class ActionRequest(BaseModel):
    agent_id: str
    action_type: str
    input_data: str

class DecisionResponse(BaseModel):
    id: str
    action_id: str
    risk_score: int
    decision: str
    reason: str
    timestamp: datetime

class PolicySchema(BaseModel):
    rule_name: str
    condition: dict
    risk_level: int
    description: str

# --- Routes ---

@app.post("/guardian/check", response_model=DecisionResponse)
async def check_action(request: ActionRequest, db: Session = Depends(get_db)):
    # 1. Create Action Record
    action_id = str(uuid.uuid4())
    db_action = Action(
        id=action_id,
        agent_id=request.agent_id,
        action_type=request.action_type,
        input_data=request.input_data
    )
    db.add(db_action)
    
    # 2. Evaluate Risk
    evaluation = await RiskEvaluator.evaluate(request.action_type, request.input_data)
    
    # 3. Create Decision Record
    decision_id = str(uuid.uuid4())
    db_decision = Decision(
        id=decision_id,
        action_id=action_id,
        risk_score=evaluation["risk_score"],
        decision=evaluation["decision"],
        reason=evaluation["reason"],
        timestamp=datetime.utcnow()
    )
    db.add(db_decision)
    db.commit()
    db.refresh(db_decision)
    
    return DecisionResponse(
        id=db_decision.id,
        action_id=db_decision.action_id,
        risk_score=db_decision.risk_score,
        decision=db_decision.decision,
        reason=db_decision.reason,
        timestamp=db_decision.timestamp
    )

@app.get("/decisions")
async def get_decisions(db: Session = Depends(get_db)):
    return db.query(Decision).order_by(Decision.timestamp.desc()).all()

@app.post("/approve/{decision_id}")
async def approve_action(decision_id: str, db: Session = Depends(get_db)):
    db_decision = db.query(Decision).filter(Decision.id == decision_id).first()
    if not db_decision:
        raise HTTPException(status_code=404, detail="Decision not found")
    
    db_decision.decision = "allow"
    db_decision.approved_by = "Human Supervisor"
    db.commit()
    return {"message": "Action approved successfully"}

@app.post("/policy")
async def create_policy(policy: PolicySchema, db: Session = Depends(get_db)):
    db_policy = Policy(
        rule_name=policy.rule_name,
        condition=policy.condition,
        risk_level=policy.risk_level,
        description=policy.description
    )
    db.add(db_policy)
    db.commit()
    return {"message": "Policy created successfully"}

@app.get("/policies")
async def get_policies(db: Session = Depends(get_db)):
    return db.query(Policy).all()

@app.get("/")
def read_root():
    return {"status": "Guardian AI is online"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
