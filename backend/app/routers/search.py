from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.models.user import User
from app.models.post import Post
from app.dependencies import get_db
from app.crud.search import search_everything

router = APIRouter(
    prefix="/search",
    tags=["Search"]
)


@router.get("/")
def search(
    q: str,
    db: Session = Depends(get_db)
):
    return search_everything(db, q)


@router.get("/users")
def search_users(
    q: str,
    db: Session = Depends(get_db)
):
    users = (
        db.query(User)
        .filter(User.user_name.ilike(f"%{q}%"))
        .limit(20)
        .all()
    )
    return [
        {"id": u.id, "user_name": u.user_name, "full_name": u.full_name, "profile_pic": u.profile}
        for u in users
    ]


@router.get("/posts")
def search_posts(
    q: str,
    db: Session = Depends(get_db)
):
    posts = (
        db.query(Post)
        .filter(Post.caption.ilike(f"%{q}%"))
        .limit(20)
        .all()
    )
    return [
        {"id": p.id, "image_url": p.media, "caption": p.caption, "owner": p.user_id}
        for p in posts
    ]
