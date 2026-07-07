from sqlalchemy.orm import Session
from app.models.follow import Follow
from app.crud.notification import create_notification

def toggle_follow(db: Session, current_user_id: int, target_user_id: int):

    if current_user_id == target_user_id:
        return {"error": "You cannot follow yourself"}

    existing = db.query(Follow).filter(
        Follow.follower_id == current_user_id,
        Follow.following_id == target_user_id
    ).first()

    if existing:
        db.delete(existing)
        db.commit()
        return {"message": "Unfollowed"}
    if not existing:
        create_notification(
            db=db,
            user_id=target_user_id,
            from_user_id=current_user_id,
            type="follow",
            message="started following you"
        )
    follow = Follow(
        follower_id=current_user_id,
        following_id=target_user_id
    )

    db.add(follow)
    db.commit()
    db.refresh(follow)

    return {"message": "Followed"}