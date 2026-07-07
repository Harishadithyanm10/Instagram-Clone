from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.dependencies import get_db, get_current_user
from app.crud.notification import get_notifications, mark_as_read

router = APIRouter(prefix="/notifications", tags=["Notifications"])


@router.get("/")
def list_notifications(
    db: Session = Depends(get_db),
    user = Depends(get_current_user)
):
    return get_notifications(db, user.id)


@router.post("/read/{notification_id}")
def read_notification(
    notification_id: int,
    db: Session = Depends(get_db)
):
    return mark_as_read(db, notification_id)