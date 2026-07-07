from sqlalchemy.orm import Session
from app.models.notification import Notification


def create_notification(
    db: Session,
    user_id: int,
    from_user_id: int,
    type: str,
    message: str,
    post_id: int = None
):

    notification = Notification(
        user_id=user_id,
        from_user_id=from_user_id,
        type=type,
        message=message,
        post_id=post_id
    )

    db.add(notification)
    db.commit()
    db.refresh(notification)

    return notification


def get_notifications(db: Session, user_id: int):

    return db.query(Notification).filter(
        Notification.user_id == user_id
    ).order_by(Notification.created_at.desc()).all()


def mark_as_read(db: Session, notification_id: int):

    notif = db.query(Notification).filter(
        Notification.id == notification_id
    ).first()

    if notif:
        notif.is_read = True
        db.commit()

    return notif