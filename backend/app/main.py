from fastapi import FastAPI
from app.routers.auth import router as auth_router

app = FastAPI(title="Instagram Clone API")

app.include_router(auth_router)

from app.routers.users import router as users_router

app.include_router(users_router)
from app.routers.posts import router as posts_router

app.include_router(posts_router)

from app.routers.likes import router as likes_router

app.include_router(likes_router)

from app.routers.follow import router as follow_router

app.include_router(follow_router)
from app.routers.story import router as story_router

app.include_router(story_router)

from app.routers.comment import router as comment_router

app.include_router(comment_router)
from app.routers.notification import router as notification_router

app.include_router(notification_router)
from app.routers.ws import router as ws_router

app.include_router(ws_router)
from app.routers.message import router as message_router

app.include_router(message_router)
from app.routers.ws_chat import router as chat_ws_router

app.include_router(chat_ws_router)
from app.routers.reels import router as reels_router

app.include_router(reels_router)
from app.routers.feed import router as feed_router

app.include_router(feed_router)
from app.routers.search import router as search_router

app.include_router(search_router)
from fastapi.middleware.cors import CORSMiddleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
@app.get("/")
def root():
    return {"message": "API running"}
