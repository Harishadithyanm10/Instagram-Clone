from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.dependencies import get_current_user,get_db
from app.crud.feed import get_feed

router = APIRouter(prefix="/feed", tags=["Feed"])


@router.get("/")
def feed(
    db: Session = Depends(get_db),
    user = Depends(get_current_user)
):
    return get_feed(db, user.id)