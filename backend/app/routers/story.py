from fastapi import APIRouter, Depends, UploadFile, File
from sqlalchemy.orm import Session
from app.models.story import Story
from app.crud.story import view_story
from app.dependencies import get_db, get_current_user
from app.crud.story import create_story, get_active_stories

router = APIRouter(prefix="/stories", tags=["Stories"])


# 📤 CREATE STORY
@router.post("/")
async def upload_story(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    user = Depends(get_current_user)
):

    return create_story(db, user.id, file.file)

# 📸 GET ACTIVE STORIES
@router.get("/")
def stories(db: Session = Depends(get_db)):

    return get_active_stories(db)

@router.post("/{story_id}/view")
def view(
    story_id: int,
    db: Session = Depends(get_db),
    user = Depends(get_current_user)
):

    story = db.query(Story).filter(Story.id == story_id).first()

    return view_story(db, story, user.id)