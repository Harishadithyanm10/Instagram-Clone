from sqlalchemy.orm import Session
from app.models.likes import Like

from app.crud.notification import create_notification
from app.models.post import Post
from app.models.user import User


def toggle_like(db: Session, current_user_id: int, post_id: int):

    existing_like = db.query(Like).filter(
        Like.user_id == current_user_id,
        Like.post_id == post_id
    ).first()

    if existing_like:
        db.delete(existing_like)
        db.commit()
        return {"message": "Unliked"}

    new_like = Like(user_id=current_user_id, post_id=post_id)
    db.add(new_like)
    db.commit()
    db.refresh(new_like)
    post = db.query(Post).filter(Post.id == post_id).first()

    if post and post.user_id != current_user_id:
        liker = db.query(User).filter(User.id == current_user_id).first()
        create_notification(
            db=db,
            user_id=post.user_id,              # owner of post
            from_user_id=current_user_id,
            type="like",
            message=f"{liker.user_name if liker else 'Someone'} liked your post",
            post_id=post.id
        )

    return {"message": "Liked"}
