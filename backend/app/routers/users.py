from fastapi import APIRouter, Depends, UploadFile, File, Form
from sqlalchemy.orm import Session

from app.dependencies import get_db, get_current_user
from app.models.user import User
from app.models.follow import Follow
from app.crud.posts import get_user_posts
from app.utils.upload import upload_file

router = APIRouter(prefix="/users", tags=["Users"])


def _user_brief(db: Session, user_id: int):
    u = db.query(User).filter(User.id == user_id).first()
    if not u:
        return {"id": user_id, "user_name": None, "full_name": None, "profile_pic": None}
    return {
        "id": u.id,
        "user_name": u.user_name,
        "full_name": u.full_name,
        "profile_pic": u.profile,
    }


def _followers_of(db: Session, user_id: int):
    ids = db.query(Follow.follower_id).filter(Follow.following_id == user_id).all()
    return [_user_brief(db, i[0]) for i in ids]


def _following_of(db: Session, user_id: int):
    ids = db.query(Follow.following_id).filter(Follow.follower_id == user_id).all()
    return [_user_brief(db, i[0]) for i in ids]


# 👤 CURRENT USER
@router.get("/me")
def get_me(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return {
        "id": current_user.id,
        "email": current_user.email,
        "user_name": current_user.user_name,
        "full_name": current_user.full_name,
        "profile": current_user.profile,
        "profile_pic": current_user.profile,
        "is_email_verified": current_user.is_email_verified,
        "followers": _followers_of(db, current_user.id),
        "following": _following_of(db, current_user.id),
    }


# ✏️ EDIT PROFILE  ->  PATCH /users/me  (multipart: full_name?, image?)
@router.patch("/me")
async def update_me(
    full_name: str = Form(None),
    image: UploadFile = File(None),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    if full_name is not None and full_name.strip():
        current_user.full_name = full_name.strip()

    if image is not None:
        upload = upload_file(image.file)
        current_user.profile = upload["url"]

    db.add(current_user)
    db.commit()
    db.refresh(current_user)

    return {
        "id": current_user.id,
        "email": current_user.email,
        "user_name": current_user.user_name,
        "full_name": current_user.full_name,
        "profile": current_user.profile,
        "profile_pic": current_user.profile,
        "is_email_verified": current_user.is_email_verified,
        "followers": _followers_of(db, current_user.id),
        "following": _following_of(db, current_user.id),
    }


# 🔍 SEARCH USERS  ->  GET /users/search?query=
@router.get("/search")
def search_users(
    query: str,
    db: Session = Depends(get_db),
):
    users = (
        db.query(User)
        .filter(
            (User.user_name.ilike(f"%{query}%")) |
            (User.full_name.ilike(f"%{query}%"))
        )
        .limit(20)
        .all()
    )
    return [
        {
            "id": u.id,
            "user_name": u.user_name,
            "full_name": u.full_name,
            "profile_pic": u.profile,
        }
        for u in users
    ]


# 🧑‍🤝‍🧑 PUBLIC PROFILE  ->  GET /users/profile/{user_id}
@router.get("/profile/{user_id}")
def get_profile(
    user_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    followers = _followers_of(db, user_id)
    following = _following_of(db, user_id)
    posts = get_user_posts(db, user_id, current_user_id=current_user.id)
    is_following = any(f["id"] == current_user.id for f in followers)
    brief = _user_brief(db, user_id)

    return {
        **brief,
        "followers": followers,
        "following": following,
        "posts": posts,
        "is_following": is_following,
    }
