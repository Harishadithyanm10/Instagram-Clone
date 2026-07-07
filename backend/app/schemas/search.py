from pydantic import BaseModel


class SearchUserResponse(BaseModel):
    id: int
    user_name: str
    full_name: str
    profile: str | None

    class Config:
        from_attributes = True


class SearchPostResponse(BaseModel):
    id: int
    media_url: str
    caption: str | None

    class Config:
        from_attributes = True