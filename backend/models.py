from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, JSON
from sqlalchemy.orm import relationship
from datetime import datetime
from .database import Base

class Action(Base):
    __tablename__ = "actions"

    id = Column(String, primary_key=True, index=True)
    agent_id = Column(String, index=True)
    action_type = Column(String)
    input_data = Column(JSON)
    timestamp = Column(DateTime, default=datetime.utcnow)

    decisions = relationship("Decision", back_populates="action")

class Decision(Base):
    __tablename__ = "decisions"

    id = Column(String, primary_key=True, index=True)
    action_id = Column(String, ForeignKey("actions.id"))
    risk_score = Column(Integer)
    decision = Column(String)  # allow, block, approve
    reason = Column(String)
    approved_by = Column(String, nullable=True)
    timestamp = Column(DateTime, default=datetime.utcnow)

    action = relationship("Action", back_populates="decisions")

class Policy(Base):
    __tablename__ = "policies"

    id = Column(Integer, primary_key=True, index=True)
    rule_name = Column(String, unique=True, index=True)
    condition = Column(JSON)  # e.g., {"type": "contains", "field": "input_data", "value": "password"}
    risk_level = Column(Integer)
    description = Column(String)
