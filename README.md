# AI Bug Fixing Assistant

A production-ready MERN stack AI debugging SaaS workspace powered by OpenAI with automatic demo fallback responses. It includes JWT auth, protected routes, a premium landing page, Monaco editing, file uploads, chat history, markdown AI responses, MongoDB persistence, rate limiting, and deployment-ready configuration for Vercel, Render, and MongoDB Atlas.

## Tech Stack

- Frontend: React, Vite, Tailwind CSS, Zustand, React Router, Monaco Editor, Framer Motion
- Backend: Node.js, Express.js, MVC structure
- Database: MongoDB Atlas with Mongoose
- Auth: JWT and bcrypt
- AI: OpenAI API (`gpt-4.1-mini`)
- Demo mode: realistic AI debugging responses activate automatically if OpenAI is unavailable
- Deployment: Vercel frontend, Render backend

## Folder Structure

```txt
.
├── client
│   ├── src
│   │   ├── components
│   │   ├── layouts
│   │   ├── pages
│   │   ├── routes
│   │   ├── services
│   │   ├── store
│   │   └── utils
│   ├── vercel.json
│   └── package.json
├── server
│   ├── src
│   │   ├── config
│   │   ├── controllers
│   │   ├── middleware
│   │   ├── models
│   │   ├── routes
│   │   ├── services
│   │   ├── utils
│   │   └── validators
│   ├── render.yaml
│   └── package.json
└── package.json
```

## Local Setup

1. Install dependencies:

```bash
npm run install:all
```

2. Create environment files:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

3. Fill in `server/.env`:

```env
MONGODB_URI=mongodb+srv://USER:PASSWORD@cluster.mongodb.net/ai-bug-assistant
JWT_SECRET=replace_with_a_long_random_secret
OPENAI_API_KEY=sk-your-openai-api-key
CLIENT_URL=http://localhost:5173
```

4. Fill in `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

5. Run both apps:

```bash
npm run dev
```

Frontend: `http://localhost:5173`  
Backend health: `http://localhost:5000/api/health`

## Production Build

```bash
npm run build
```

## Deploy Frontend on Vercel

1. Import the repository in Vercel.
2. Set the root directory to `client`.
3. Add the environment variable:

```env
VITE_API_URL=https://your-render-service.onrender.com/api
```

4. Build command: `npm run build`
5. Output directory: `dist`

The included `client/vercel.json` handles SPA routing.

## Deploy Backend on Render

1. Create a Web Service from the repository.
2. Set the root directory to `server`.
3. Build command: `npm install`
4. Start command: `npm start`
5. Add environment variables from `server/.env.example`.
6. Set `CLIENT_URL` to your Vercel frontend URL.

The included `server/render.yaml` can also be used as a Render blueprint.

## API Overview

- `POST /api/auth/register` creates a user
- `POST /api/auth/login` returns a JWT
- `GET /api/auth/me` returns the current user
- `GET /api/chats` lists saved debugging sessions
- `POST /api/chats/analyze` analyzes code, errors, and security issues
- `GET /api/chats/:id` fetches one session
- `DELETE /api/chats/:id` deletes a session
- `POST /api/files/upload` uploads a source file

## Notes

- Supported languages: JavaScript, Python, Java, C++
- Uploaded files are limited to source-like text files.
- AI requests are protected by JWT and a stricter rate limit.
- If OpenAI is unavailable or returns malformed output, the backend returns a portfolio-safe demo response and marks the session with `demoMode`.
- If OpenAI returns `401 Incorrect API key`, create a fresh key in the OpenAI dashboard, replace `OPENAI_API_KEY` in `server/.env`, and restart the backend process.
- Never commit real `.env` files.
