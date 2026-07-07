from sqlalchemy.orm import Session
from app.models.post import Post
from app.models.user import User
from app.models.likes import Like
from app.models.follow import Follow

from app.utils.upload import upload_file


def post_to_dict(db: Session, post: Post, current_user_id: int = None):
    """Serialize a Post ORM object into the flat shape the frontend expects."""
    like_count = db.query(Like).filter(Like.post_id == post.id).count()

    is_liked = False
    if current_user_id is not None:
        is_liked = db.query(Like).filter(
            Like.post_id == post.id,
            Like.user_id == current_user_id
        ).first() is not None

    return {
        "id": post.id,
        "image_url": post.media,
        "caption": post.caption,
        "owner": post.user_id,
        "owner_name": post.user.user_name if post.user else None,
        "owner_avatar": post.user.profile if post.user else None,
        "created_at": post.created_at.isoformat() if post.created_at else None,
        "likes": like_count,
        "is_liked": is_liked,
    }


def create_post(db, user_id, file, caption=None):

    upload = upload_file(file)

    post = Post(
        user_id=user_id,
        media=upload["url"],
        caption=caption
    )

    db.add(post)
    db.commit()
    db.refresh(post)

    return post_to_dict(db, post, current_user_id=user_id)


def get_all_posts(db: Session):
    return db.query(Post).order_by(Post.created_at.desc()).all()


def get_user_posts(db: Session, user_id: int, current_user_id: int = None):
    posts = (
        db.query(Post)
        .filter(Post.user_id == user_id)
        .order_by(Post.created_at.desc())
        .all()
    )
    return [post_to_dict(db, p, current_user_id) for p in posts]


def get_feed(db, current_user):

    # 👇 STEP 1: get followed users
    following_ids = db.query(Follow.following_id).filter(
        Follow.follower_id == current_user.id
    ).all()

    # convert tuples → list
    following_ids = [f[0] for f in following_ids]

    # include yourself (Instagram shows your own posts too)
    following_ids.append(current_user.id)

    # 👇 STEP 2: fetch posts only from these users
    posts = (
        db.query(Post)
        .filter(Post.user_id.in_(following_ids))
        .order_by(Post.created_at.desc())
        .all()
    )

    return [post_to_dict(db, post, current_user.id) for post in posts]
