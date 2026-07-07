from sqlalchemy.orm import Session
from app.models.message import Message


def _message_to_dict(m: Message):
    return {
        "id": m.id,
        "sender_id": m.sender_id,
        "receiver_id": m.receiver_id,
        "content": m.content,
        "timestamp": m.created_at.isoformat() if m.created_at else None,
    }


def send_message(db: Session, sender_id: int, receiver_id: int, content: str):

    message = Message(
        sender_id=sender_id,
        receiver_id=receiver_id,
        content=content
    )

    db.add(message)
    db.commit()
    db.refresh(message)

    return _message_to_dict(message)


def get_chat(db: Session, user1_id: int, user2_id: int):

    messages = db.query(Message).filter(
        ((Message.sender_id == user1_id) & (Message.receiver_id == user2_id)) |
        ((Message.sender_id == user2_id) & (Message.receiver_id == user1_id))
    ).order_by(Message.created_at.asc()).all()

    return [_message_to_dict(m) for m in messages]
