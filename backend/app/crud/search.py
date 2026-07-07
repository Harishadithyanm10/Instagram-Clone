from sqlalchemy.orm import Session
from sqlalchemy import or_

from app.models.user import User
from app.models.post import Post


def search_everything(db: Session, query: str):

    users = (
        db.query(User)
        .filter(
            or_(
                User.user_name.ilike(f"%{query}%"),
                User.full_name.ilike(f"%{query}%")
            )
        )
        .limit(20)
        .all()
    )

    posts = (
        db.query(Post)
        .filter(
            Post.caption.ilike(f"%{query}%")
        )
        .limit(20)
        .all()
    )

    return {
        "users": [
            {
                "id": u.id,
                "user_name": u.user_name,
                "full_name": u.full_name,
                "profile_pic": u.profile,
            }
            for u in users
        ],
        "posts": [
            {
                "id": p.id,
                "image_url": p.media,
                "caption": p.caption,
                "owner": p.user_id,
            }
            for p in posts
        ],
    }
