from sqlalchemy.orm import Session
from app.models.post import Post
from app.models.follow import Follow


def get_feed(db: Session, user_id: int, limit: int = 20):

    # Step 1: get users you follow
    following = db.query(Follow.following_id).filter(
        Follow.follower_id == user_id
    ).subquery()

    # Step 2: get posts from them + yourself
    posts = db.query(Post).filter(
        (Post.user_id.in_(following)) |
        (Post.user_id == user_id)
    ).order_by(Post.created_at.desc()).limit(limit).all()

    return posts