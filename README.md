# 📸 Instagram Clone

A modern, full-stack Instagram Clone built with a scalable architecture, featuring authentication, posts, likes, comments, follows, stories, real-time notifications, messaging, and an elegant responsive UI.

---

## ✨ Features

### 🔐 Authentication
- User Registration
- Login & Logout
- JWT Authentication
- Refresh Tokens
- Protected Routes
- Password Hashing
- Forgot Password (Optional)

### 👤 User Profile
- Edit Profile
- Profile Picture Upload
- Bio & Website
- Followers & Following
- Private/Public Accounts
- Suggested Users

### 📷 Posts
- Create Posts
- Upload Multiple Images
- Image Compression
- Captions
- Hashtags
- Location Tagging
- Delete Posts
- Edit Captions

### ❤️ Social Features
- Like & Unlike Posts
- Save Posts
- Comment on Posts
- Reply to Comments
- Share Posts
- Follow & Unfollow Users

### 📖 Stories
- Upload Stories
- View Stories
- Story Highlights
- Story Expiration (24 Hours)
- Story Viewers

### 💬 Messaging
- One-to-One Chat
- Send Images
- Read Receipts
- Typing Indicator
- Online Status
- Real-Time Messaging

### 🔔 Notifications
- Likes
- Comments
- Follows
- Mentions
- Story Notifications

### 🔍 Explore
- Search Users
- Search Hashtags
- Trending Posts
- Suggested Accounts

### 📱 Responsive Design
- Desktop
- Tablet
- Mobile Friendly

---

# 🛠 Tech Stack

## Frontend

- React
- TypeScript
- Tailwind CSS
- React Router
- TanStack Query
- Axios

## Backend

- FastAPI
- Python
- SQLAlchemy
- PostgreSQL
- Redis
- JWT Authentication

## Storage

- Supabase Storage / AWS S3 / Cloudinary

## Realtime

- WebSockets
- Redis Pub/Sub

## Deployment

- Frontend: Vercel
- Backend: Render
- Database: PostgreSQL
- CDN: Cloudflare

---

# 📂 Project Structure

```text
instagram-clone/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── app/
│   ├── api/
│   ├── models/
│   ├── services/
│   ├── database/
│   └── requirements.txt
│
├── docker/
├── docs/
├── .env.example
├── docker-compose.yml
└── README.md
```

---

# 🚀 Getting Started

## Clone the repository

```bash
git clone https://github.com/yourusername/instagram-clone.git

cd instagram-clone
```

---

## Backend Setup

```bash
cd backend

python -m venv .venv

source .venv/bin/activate
# Windows
.venv\Scripts\activate

pip install -r requirements.txt
```

Create a `.env`

```env
DATABASE_URL=

JWT_SECRET=

REDIS_URL=

SUPABASE_URL=

SUPABASE_KEY=
```

Run

```bash
uvicorn app.main:app --reload
```

---

## Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

---

# 📸 Screenshots

| Home | Profile | Explore |
|------|---------|----------|
| Add screenshots | Add screenshots | Add screenshots |

---

# 🔐 Authentication Flow

```text
User Login
      │
      ▼
Backend verifies credentials
      │
      ▼
JWT Access Token
      │
      ▼
Protected API Requests
      │
      ▼
Refresh Token Rotation
```

---

# 📡 API Overview

### Authentication

```
POST /auth/register
POST /auth/login
POST /auth/logout
POST /auth/refresh
```

### Users

```
GET    /users/{id}
PATCH  /users/{id}
GET    /users/search
```

### Posts

```
GET    /posts
POST   /posts
PATCH  /posts/{id}
DELETE /posts/{id}
```

### Likes

```
POST /posts/{id}/like
DELETE /posts/{id}/like
```

### Comments

```
POST /posts/{id}/comments
DELETE /comments/{id}
```

### Stories

```
POST /stories
GET /stories
```

### Chat

```
GET /conversations
POST /messages
```

---

# 🎯 Future Improvements

- Video Reels
- Live Streaming
- AI Caption Generator
- AI Content Moderation
- Push Notifications
- Dark Mode
- PWA Support
- End-to-End Encryption
- Voice Messages
- Group Chats

---

# 🧪 Testing

```bash
pytest
```

Frontend

```bash
npm test
```

---

# 📈 Performance

- Lazy Loading
- Image Optimization
- Infinite Scrolling
- Redis Caching
- Database Indexing
- Optimistic Updates

---

# 🤝 Contributing

1. Fork the repository

2. Create a feature branch

```bash
git checkout -b feature/amazing-feature
```

3. Commit

```bash
git commit -m "Add amazing feature"
```

4. Push

```bash
git push origin feature/amazing-feature
```

5. Open a Pull Request

---

# 📄 License

This project is licensed under the MIT License.

---

# ⭐ Support

If you found this project helpful, consider giving it a ⭐ on GitHub!