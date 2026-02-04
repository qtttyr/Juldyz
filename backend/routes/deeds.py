from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from backend.database import get_db
from backend.models import Deed, StarState, User
from backend.schemas.deeds import DeedCreate, DeedResponse
from backend.routes.auth import get_current_user
from backend.services.ai_service import ai_service

router = APIRouter(prefix="/deeds", tags=["deeds"])

@router.post("/", response_model=DeedResponse)
async def create_deed(
    deed_data: DeedCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # Analyze deed with AI
    analysis = await ai_service.analyze_deed(deed_data.description or "")
    
    # Create deed
    db_deed = Deed(
        user_id=current_user.id,
        title=deed_data.title,
        description=deed_data.description,
        category=analysis["category"],
        ai_analysis=analysis,
        impact_score=analysis["intensity_boost"] * 10 # Scale for impact
    )
    db.add(db_deed)
    
    # Update Star State
    star = db.query(StarState).filter(StarState.user_id == current_user.id).first()
    if not star:
        star = StarState(user_id=current_user.id)
        db.add(star)
    
    star.size += analysis["size_boost"]
    star.intensity += analysis["intensity_boost"]
    star.color = analysis["color"]
    star.total_deeds += 1
    
    db.commit()
    db.refresh(db_deed)
    return db_deed

@router.get("/", response_model=List[DeedResponse])
async def list_deeds(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return db.query(Deed).filter(Deed.user_id == current_user.id).all()
