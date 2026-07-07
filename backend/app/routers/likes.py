from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.dependencies import get_db, get_current_user
from app.crud.likes import toggle_like

router = APIRouter(prefix="/likes", tags=["Likes"])


@router.post("/{post_id}")
def like_post(
    post_id: int,
    db: Session = Depends(get_db),
    user = Depends(get_current_user)
):  
    return toggle_like(db, user.id, post_id)