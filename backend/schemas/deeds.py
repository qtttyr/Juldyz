from pydantic import BaseModel
from uuid import UUID
from datetime import datetime
from typing import Optional, Dict, Any

class DeedBase(BaseModel):
    title: str
    description: Optional[str] = None

class DeedCreate(DeedBase):
    pass

class DeedResponse(DeedBase):
    id: UUID
    category: str
    impact_score: float
    created_at: datetime

    class Config:
        from_attributes = True

class StarStateResponse(BaseModel):
    size: float
    intensity: float
    color: str
    evolution_stage: str
    total_deeds: float

    class Config:
        from_attributes = True
