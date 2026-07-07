# What was broken between your frontend and backend

Your frontend was well-built and consistent — the backend just didn't actually
implement the contract it was supposed to. Here's everything that was fixed:

1. **`/users/*` router didn't exist at all.** The frontend calls `/users/me`,
   `/users/search?query=`, and `/users/profile/{id}`, but the backend only had
   `/auth/me`. Added `app/routers/users.py` with all three, including
   followers/following/posts on the profile response.

2. **Login used the wrong content type.** The backend expected
   `OAuth2PasswordRequestForm` (form-urlencoded `username`/`password`), but the
   frontend sends JSON `{ user_name, password }`. Every login attempt was
   failing with a 422 before this fix. Login now accepts the JSON body.

3. **File upload field name mismatch.** `POST /posts/` expected a field named
   `file`, but the frontend's FormData uses `image`. Fixed to accept `image`.

4. **Comments and messages expected query params, not JSON.** `content` and
   `receiver_id` were plain function parameters (FastAPI treats those as query
   params), but the frontend sends a JSON body. Both now accept proper
   Pydantic request bodies.

5. **`toggle_like` crashed on every fresh like.** It received `user.id` (an
   int) but then tried to call `.id` / `.user_name` on it, which raised an
   AttributeError. Fixed.

6. **Response shapes didn't match what the UI expects.** Posts/feed responses
   now return `image_url`, `owner`, `owner_name`, `likes`, `is_liked` (instead
   of `media`, a nested `user` object, and `like_count`) to match what
   `Home.js`, `Profile.js`, and `Reels.js` actually read. Comments/messages
   now include `owner_name`/`user_name` and `timestamp` fields the same way.

## One thing to fix on the frontend side too

In `src/api/posts.js`, the upload call manually sets:
```js
headers: { 'Content-Type': 'multipart/form-data' }
```
This strips out the automatic multipart boundary that the browser normally
adds, which silently breaks every image/video upload. Just delete that
`headers` line entirely — axios will set the correct header (with boundary)
on its own when you pass it a `FormData` object:
```js
export const createPost = (formData) => api.post('/posts/', formData);
```

## Running it
Nothing else changed — same `.env`, same `pip install -r requirements.txt`
(or your existing environment), same `uvicorn app.main:app --reload`.
