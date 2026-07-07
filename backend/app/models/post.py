from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime

from app.db.base import Base

from app.models.likes import Like



class Post(Base):
    __tablename__ = "posts"

    id = Column(Integer, primary_key=True, index=True)
    likes = relationship("Like", cascade="all, delete")
    # 🔗 owner of post
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)

    # 📸 media (image/video URL from Cloudinary/Supabase later)
    media = Column(String, nullable=False)

    # ✍️ caption like Instagram
    caption = Column(Text, nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow)

    # 🔗 relationship (like Django related_name)
    user = relationship("User", back_populates="posts")