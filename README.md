# Spotify Clone (Beginner-Friendly)

A beginner-friendly Spotify clone backend built with Node.js, Express, and MongoDB.

> This project is intended for learning and prototyping only. It is not production-ready.

## Features

- User registration and login
- JWT-based authentication
- Artist-only music upload and album creation
- Music and album listing
- File upload with temporary storage and optional cloud storage via ImageKit

## Project Structure

- `src/app.js` - Express app setup and middleware
- `src/server.js` - App bootstrap and DB connection
- `src/routes/` - Route definitions for auth and music
- `src/controller/` - Request handlers
- `src/models/` - Mongoose schemas
- `src/db/db.js` - MongoDB connection logic
- `src/middleware/` - Authentication and file upload middleware
- `src/services/` - Storage upload service
- `src/utils/` - API response and error utilities

## Prerequisites

- Node.js 18+
- MongoDB running locally or remote
- Optional ImageKit account for file uploads

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in project root with values like:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017
ACCESS_TOKEN_SECRET=your_access_token_secret
ACCESS_TOKEN_EXPIRATION=7d
REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRATION=30d
IMAGEKIT_PUBLIC_KEY=your_public_key
IMAGEKIT_PRIVATE_KEY=your_private_key
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_id
CORS_ORIGIN=http://localhost:3000
NODE_ENV=development
```

3. Start the app:

```bash
npm run dev
```

## API Endpoints

### Authentication

- `POST /api/auth/register` - register a new user
- `POST /api/auth/login` - login user and set auth cookie
- `POST /api/auth/logout` - clear the authentication cookie and logout
- `GET /api/auth/user` - get currently authenticated user

### Music

- `POST /api/music/upload` - upload a music file (`artist` role only)
- `POST /api/music/album` - create an album (`artist` role only)
- `GET /api/music/musics` - list musics
- `GET /api/music/albums` - list albums
- `GET /api/music/test` - test route

## Notes

- The project uses cookie-based JWT authentication.
- Uploaded files are temporarily saved under `public/temp/` before being uploaded to ImageKit.
- The current setup is for learning and should be improved for production: validation, rate limiting, security hardening, and better error handling.

## Git Ignore

The repository already includes a `.gitignore` to exclude `node_modules/`, `.env`, temporary uploads, logs, and editor folders.
