from sqlalchemy import Table,Column, Integer, ForeignKey, DateTime ,String
from datetime import datetime, timedelta
from sqlalchemy.orm import relationship
from app.db.base import Base

story_views = Table(
    "story_views",
    Base.metadata,
    Column("user_id", Integer, ForeignKey("users.id")),
    Column("story_id", Integer, ForeignKey("stories.id"))
)
class Story(Base):
    __tablename__ = "stories"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"))

    media = Column(String, nullable=False)

    created_at = Column(DateTime, default=datetime.utcnow)

    expires_at = Column(DateTime, default=lambda: datetime.utcnow() + timedelta(hours=24))
    viewers = relationship("User", secondary=story_views, backref="viewed_stories")