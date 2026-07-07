from sqlalchemy.orm import Session
from app.models.comment import Comment
from app.models.post import Post
from app.models.user import User
from app.crud.notification import create_notification


def _comment_to_dict(db: Session, comment: Comment):
    user = db.query(User).filter(User.id == comment.user_id).first()
    return {
        "id": comment.id,
        "post_id": comment.post_id,
        "user_id": comment.user_id,
        "owner_name": user.user_name if user else None,
        "user_name": user.user_name if user else None,
        "content": comment.content,
        "created_at": comment.created_at.isoformat() if comment.created_at else None,
    }


def create_comment(db: Session, post_id: int, user_id: int, content: str):

    comment = Comment(
        post_id=post_id,
        user_id=user_id,
        content=content
    )

    db.add(comment)
    db.commit()
    db.refresh(comment)
    post = db.query(Post).filter(Post.id == post_id).first()

    if post and post.user_id != user_id:
        create_notification(
            db=db,
            user_id=post.user_id,
            from_user_id=user_id,
            type="comment",
            message="commented on your post",
            post_id=post.id
        )

    return _comment_to_dict(db, comment)


def get_post_comments(db: Session, post_id: int):

    comments = db.query(Comment).filter(
        Comment.post_id == post_id
    ).order_by(Comment.created_at.asc()).all()

    return [_comment_to_dict(db, c) for c in comments]
