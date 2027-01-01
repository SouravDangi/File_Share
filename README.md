# FileShare

MERN file-sharing app with JWT accounts, authenticated Cloudinary raw storage,
MongoDB metadata, password-protected share links, link expiration,
download-request limits, deletion and a responsive React dashboard.

Upload a file, get a private `/share/:key` link, and control who can download
it: optional link password, expiry in hours (1–720) and a download limit
(1–1000). Files up to 10 MB; PDF, PNG, JPG, JPEG, TXT and ZIP are allowed.

## Project structure

```
FileShare/
├── client/                     # React + Vite frontend (plain CSS, no Tailwind)
│   ├── index.html
│   ├── vite.config.js          # dev server + /api proxy to localhost:5000
│   └── src/
│       ├── main.jsx            # entry point
│       ├── App.jsx             # routing: /share/:key, dashboard, or auth
│       ├── style.css           # whole design system (light theme, one accent)
│       ├── api/
│       │   ├── client.js       # fetch wrapper (token header, {error} handling)
│       │   ├── auth.js         # register / login calls
│       │   └── files.js        # list / upload / delete / download calls
│       ├── components/
│       │   ├── Sidebar.jsx     # desktop sidebar, mobile top bar + bottom nav
│       │   ├── StatCards.jsx   # dashboard totals
│       │   ├── UploadForm.jsx  # drag-and-drop upload panel
│       │   ├── FileList.jsx    # list + empty/loading states
│       │   ├── FileCard.jsx    # one file: badge, usage bar, copy/delete
│       │   ├── AuthForm.jsx    # sign in / create account
│       │   ├── PasswordField.jsx
│       │   ├── Message.jsx     # success / error banner
│       │   └── Icons.jsx       # inline SVG icons
│       ├── pages/
│       │   ├── AuthPage.jsx    # split pitch + form layout
│       │   ├── DashboardPage.jsx
│       │   └── SharePage.jsx   # public download page for /share/:key
│       └── utils/
│           ├── format.js       # size, dates, link status
│           └── download.js     # save a downloaded Blob
└── server/                     # Express + MongoDB + Cloudinary backend
    ├── index.js                # entry: env check, DB connect, listen
    ├── .env.example
    └── src/
        ├── app.js              # Express setup, routes, static client, errors
        ├── config/
        │   ├── db.js           # Mongoose connection
        │   └── cloudinary.js   # Cloudinary credentials config
        ├── models/
        │   ├── User.js
        │   └── SharedFile.js   # mongoose model name "File" (same collection)
        ├── middleware/
        │   ├── auth.js         # Bearer JWT check
        │   ├── upload.js       # multer memory upload, 10 MB, type filter
        │   ├── rateLimiters.js # api 100/min, login 10/min, download 15/min
        │   └── errorHandler.js # { error } shape, 409 duplicate, 400 multer
        ├── controllers/
        │   ├── authController.js     # register, login
        │   ├── fileController.js     # upload, list, delete
        │   └── downloadController.js # password/expiry/limit + file response
        ├── routes/
        │   ├── authRoutes.js
        │   ├── fileRoutes.js
        │   └── downloadRoutes.js
        ├── services/
        │   └── cloudinaryService.js  # upload / destroy / private download URL
        └── utils/
            └── asyncHandler.js
```

## Setup

1. Install Node.js 20+ and start MongoDB (local or Atlas). Create a free
   Cloudinary account for file storage.
2. In `server/`, copy `.env.example` to `.env` and fill in the MongoDB URI,
   a long random JWT secret, and your Cloudinary credentials.
3. Backend: in `server/` run `npm install`, then `npm start`
   (or `npm run dev` for auto-restart on changes). API on port 5000.
4. Frontend (development): in `client/` run `npm install`, then
   `npm run dev`. Open http://localhost:5173 — `/api` calls are proxied to
   the backend.
5. Single-server deployment: run `npm run build` in `client/`, then start the
   server and open port 5000. Express serves `client/dist` with an SPA
   fallback, so `/share/:key` links work directly.

## API endpoints

All errors return `{ "error": "message" }`. Authenticated routes need an
`Authorization: Bearer <token>` header; tokens expire after 1 day.

| Method | Endpoint             | Auth | Body / notes                                                                 |
| ------ | -------------------- | ---- | ---------------------------------------------------------------------------- |
| POST   | `/api/register`      | No   | `{ email, password }` — password min 8 chars. `409` if email already exists. |
| POST   | `/api/login`         | No   | `{ email, password }` → `{ token }`. Rate-limited to 10/min.                 |
| POST   | `/api/files`         | Yes  | Multipart: `file`, optional `password`, `hours` (1–720, default 24), `limit` (1–1000, default 10) → `{ key }`. |
| GET    | `/api/files`         | Yes  | Caller's files, newest first: name, size, key, expires, limit, count, createdAt. |
| DELETE | `/api/files/:key`    | Yes  | Deletes the cloud object and metadata. `404` if not found/not yours.         |
| POST   | `/api/download/:key` | No   | `{ password }` → file as attachment. `410` if expired/limit reached, `403` wrong password, `502` cloud fetch failed. Rate-limited to 15/min. |

Share links look like `https://your-host/share/<key>` and open the public
download page — no account needed for the receiver.

## Limitations

Starter source, not integration-tested end to end. Verify authenticated raw
Cloudinary download behavior with your account. Download counts track issued
URLs, not completed transfers; signed URLs may be reused during their
60-second validity. Expiration blocks new URLs but does not automatically
delete cloud objects. File extension validation is not malware scanning or
content validation. CSS is plain CSS, not Tailwind. Email sharing is via
copying links manually; Nodemailer delivery is not implemented. Add automated
tests, content scanning, storage quotas, cleanup jobs and stronger session
handling before production.
