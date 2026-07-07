from sqlalchemy.orm import Session
from app.models.reels import Reel
from app.models.user import User


def _reel_to_dict(db: Session, reel: Reel):
    user = db.query(User).filter(User.id == reel.user_id).first()
    return {
        "id": reel.id,
        "video_url": reel.video_url,
        "caption": reel.caption,
        "owner": reel.user_id,
        "owner_name": user.user_name if user else None,
        "owner_avatar": user.profile if user else None,
        "created_at": reel.created_at.isoformat() if reel.created_at else None,
    }


def create_reel(db: Session, user_id: int, video_url: str, caption: str = None):

    reel = Reel(
        user_id=user_id,
        video_url=video_url,
        caption=caption
    )

    db.add(reel)
    db.commit()
    db.refresh(reel)

    return _reel_to_dict(db, reel)


def get_reels(db: Session, skip: int = 0, limit: int = 20):

    reels = (
        db.query(Reel)
        .order_by(Reel.created_at.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )
    return [_reel_to_dict(db, r) for r in reels]
