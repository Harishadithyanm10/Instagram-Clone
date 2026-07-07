from sqlalchemy import Column, Integer, String, Boolean, DateTime
from sqlalchemy.sql import func
from app.db.base import Base
from sqlalchemy.orm import relationship
from sqlalchemy.orm import relationship


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)

    email = Column(String(100), unique=True, index=True, nullable=False)
    full_name = Column(String(100), nullable=False)
    user_name = Column(String(50), unique=True, index=True, nullable=False)

    password = Column(String(255), nullable=False)

    profile = Column(String(255), nullable=True)  # Cloudinary URL
    followers = relationship(
        "Follow",
        foreign_keys="[Follow.following_id]",
        cascade="all, delete"
    )

    following = relationship(
        "Follow",
        foreign_keys="[Follow.follower_id]",
        cascade="all, delete"
)
    posts_no = Column(Integer, default=0)

    email_otp = Column(String(10), nullable=True)
    is_email_verified = Column(Boolean, default=False)


    posts = relationship("Post", back_populates="user")
    is_active = Column(Boolean, default=True)
    is_admin = Column(Boolean, default=False)
    is_staff = Column(Boolean, default=False)
    is_online = Column(Boolean, default=False)

    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())