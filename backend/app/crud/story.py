from sqlalchemy.orm import Session
from datetime import datetime

from app.models.story import Story
from app.models.user import User


def create_story(db: Session, user_id: int, media_url: str):

    story = Story(
        user_id=user_id,
        media=media_url
    )

    db.add(story)
    db.commit()
    db.refresh(story)

    return story


def get_active_stories(db: Session, user_id: int):

    now = datetime.utcnow()

    stories = db.query(Story).filter(
        Story.expires_at > now
    ).all()

    # unseen first
    sorted_stories = sorted(
        stories,
        key=lambda s: user_id in [u.id for u in s.viewers]
    )

    return sorted_stories

def view_story(db: Session, story, user_id: int):

    if user_id not in [u.id for u in story.viewers]:
        story.viewers.append(
            db.query(User).filter(User.id == user_id).first()
        )
        db.commit()

    return {"message": "view recorded"}