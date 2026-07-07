from fastapi import APIRouter, Depends, UploadFile, File, Form
from sqlalchemy.orm import Session

from app.dependencies import get_db, get_current_user
from app.crud.posts import create_post, get_user_posts, get_feed

router = APIRouter(prefix="/posts", tags=["Posts"])


# 🔥 CREATE POST (matches frontend FormData: fields "image" + "caption")
@router.post("/")
async def upload_post(
    caption: str = Form(None),
    image: UploadFile = File(...),
    db: Session = Depends(get_db),
    user = Depends(get_current_user)
):
    return create_post(db, user.id, image.file, caption)


# 📸 FEED (Instagram home page)
@router.get("/feed")
def feed(
    db: Session = Depends(get_db),
    user = Depends(get_current_user)
):
    return get_feed(db, user)


# 👤 USER POSTS
@router.get("/user/{user_id}")
def user_posts(
    user_id: int,
    db: Session = Depends(get_db),
    user = Depends(get_current_user)
):
    return get_user_posts(db, user_id, current_user_id=user.id)
