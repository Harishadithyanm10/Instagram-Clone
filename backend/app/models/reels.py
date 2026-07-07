from sqlalchemy import Column, Integer, ForeignKey, Text, DateTime
from datetime import datetime

from app.db.base import Base


class Reel(Base):
    __tablename__ = "reels"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"))

    video_url = Column(Text, nullable=False)
    caption = Column(Text, nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow)