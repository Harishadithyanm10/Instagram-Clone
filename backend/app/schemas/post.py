from pydantic import BaseModel
from typing import Optional


class UserOut(BaseModel):
    id: int
    user_name: str
    profile: Optional[str] = None

    class Config:
        from_attributes = True


class PostOut(BaseModel):
    id: int
    media: str
    caption: Optional[str]
    created_at: str

    user: UserOut
    like_count: int
    is_liked: bool

    class Config:
        from_attributes = True