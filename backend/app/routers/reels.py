from fastapi import APIRouter, Depends, UploadFile, File, Form
from sqlalchemy.orm import Session

from app.dependencies import get_db, get_current_user
from app.crud.reels import create_reel, get_reels
from app.utils.upload import upload_file

router = APIRouter(prefix="/reels", tags=["Reels"])


# 📤 CREATE REEL (VIDEO UPLOAD) — field name "video" matches frontend FormData
@router.post("/")
async def upload_reel(
    caption: str = Form(None),
    video: UploadFile = File(...),
    db: Session = Depends(get_db),
    user = Depends(get_current_user)
):
    upload = upload_file(video.file)
    return create_reel(db, user.id, upload["url"], caption)


# 📥 GET REELS FEED
@router.get("/")
def reels_feed(
    skip: int = 0,
    limit: int = 20,
    db: Session = Depends(get_db)
):
    return get_reels(db, skip, limit)
