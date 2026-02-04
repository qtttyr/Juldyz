from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from backend.database import get_db
from backend.models import StarState, User
from backend.schemas.deeds import StarStateResponse
from backend.routes.auth import get_current_user

router = APIRouter(prefix="/galaxy", tags=["galaxy"])

@router.get("/state", response_model=StarStateResponse)
async def get_galaxy_state(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    star = db.query(StarState).filter(StarState.user_id == current_user.id).first()
    if not star:
        # Create default star if none exists
        star = StarState(user_id=current_user.id)
        db.add(star)
        db.commit()
        db.refresh(star)
    
    return star
