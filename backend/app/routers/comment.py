from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.dependencies import get_db, get_current_user
from app.schemas.comment import CommentCreate
from app.crud.comment import create_comment, get_post_comments

router = APIRouter(prefix="/comments", tags=["Comments"])


# ➕ ADD COMMENT  (JSON body: { content })
@router.post("/{post_id}")
def add_comment(
    post_id: int,
    body: CommentCreate,
    db: Session = Depends(get_db),
    user = Depends(get_current_user)
):
    return create_comment(db, post_id, user.id, body.content)


# 📥 GET COMMENTS OF POST
@router.get("/{post_id}")
def comments(
    post_id: int,
    db: Session = Depends(get_db)
):
    return get_post_comments(db, post_id)
