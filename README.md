# webPro

React (Vite) client + Express/MongoDB server, with Google sign-in.

## Setup
1. `server/.env` (copy `server/.env.example`) – `MONGO_URI`, `GOOGLE_CLIENT_ID`. **Never commit it.**
2. `client/.env` (copy `client/.env.example`) – `VITE_API_URL`, `VITE_GOOGLE_CLIENT_ID`.
3. Google Cloud Console -> Credentials -> OAuth client (Web). Add the site URL (e.g. `http://localhost:5173` and the deployed URL) to *Authorized JavaScript origins*.

## Run locally
    cd server && npm install && npm run dev
    cd client && npm install && npm run dev

## Production (single service)
`npm run build` then `npm start` – the server serves `client/dist`.
Set env vars on the host: `MONGO_URI`, `GOOGLE_CLIENT_ID`, and build-time `VITE_GOOGLE_CLIENT_ID` (leave `VITE_API_URL` empty to use the same origin).

Admin users: set `isAdmin: true` on the user document in MongoDB.
