from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.dependencies import get_db, get_current_user
from app.schemas.message import MessageCreate
from app.crud.message import send_message, get_chat
from app.websockets.manager import manager

router = APIRouter(prefix="/messages", tags=["Messages"])


# 📤 SEND MESSAGE  (JSON body: { receiver_id, content })
@router.post("/")
async def send(
    body: MessageCreate,
    db: Session = Depends(get_db),
    user = Depends(get_current_user)
):
    result = send_message(db, user.id, body.receiver_id, body.content)

    # Push it over the websocket too, so the recipient sees it live.
    try:
        await manager.send_personal_message(
            user_id=body.receiver_id,
            message={
                "type": "message",
                "from_user_id": user.id,
                "message": body.content,
            },
        )
    except Exception:
        pass

    return result


# 📥 GET CHAT
@router.get("/{user_id}")
def chat(
    user_id: int,
    db: Session = Depends(get_db),
    user = Depends(get_current_user)
):
    return get_chat(db, user.id, user_id)
