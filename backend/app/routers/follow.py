from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.dependencies import get_db, get_current_user
from app.crud.follow import toggle_follow

router = APIRouter(prefix="/follow", tags=["Follow"])


@router.post("/{user_id}")
def follow_user(
    user_id: int,
    db: Session = Depends(get_db),
    user = Depends(get_current_user)
):
    return toggle_follow(db, user.id, user_id)