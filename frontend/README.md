# Instagram Clone — Frontend (Tailwind rebuild)

A ground-up rebuild of the UI using Tailwind CSS + lucide-react icons, styled
to actually look like Instagram (dark theme, rounded cards, gradient
wordmark), wired against the fixed FastAPI backend.

## Pages
- **Login / Register / Verify OTP** — auth flow. (Password reset was never
  implemented on the backend, so it's not included here rather than shipping
  a UI that silently fails.)
- **Home** — feed with stories row, like/comment (optimistic UI, reverts on
  failure), post media.
- **Profile** — your grid of posts, working "Edit profile" modal (name +
  avatar via `PATCH /users/me`).
- **Profile friend** — someone else's profile, working Follow/Unfollow and a
  "Message" button that jumps straight into a conversation with them.
- **Message** — conversation list (built from who you follow/are followed
  by), full chat history via `GET /messages/{id}`, sending via
  `POST /messages/`, and **live delivery over the existing websocket** so
  messages appear instantly without a refresh.
- **Reels** — grid feed + upload.
- **Search** — debounced search across users and post captions.

## Why likes/messages actually work now
- **Likes**: optimistic update on click, calls `POST /likes/{post_id}`, and
  reverts the UI if the request fails — no more silent no-ops.
- **Messages**: this needed the websocket wired in on both ends. The contact
  list uses your existing follow graph (there's no dedicated "conversations"
  endpoint on the backend), and incoming messages get pushed live via the
  same `ws://.../ws/{user_id}` connection the backend already broadcasts on
  after `POST /messages/`.

## Running it
```bash
npm install
npm start
```
`.env` already points at `http://127.0.0.1:8000` — update `REACT_APP_API`
and `REACT_APP_WS` if your backend runs elsewhere.

## Tech
React 19, React Router 7, Tailwind CSS 3, lucide-react icons, axios.
