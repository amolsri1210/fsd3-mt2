# Campus Lost and Found Portal

Full stack MT2 practical examination project. The frontend uses React, Vite, React Router and Fetch. The backend uses Node.js, Express, Mongoose and MongoDB.
live url:-https://fsd3-mt2-frontend-lwyq.onrender.com/

## Project structure

See `frontend/` and `backend/` for the required separate applications. `backend/app.jsx` configures and exports the Express application; `backend/server.js` connects MongoDB and starts it. Student identity is shown in the footer of every frontend page.

## Run locally

1. Install Node.js 20+ and MongoDB (or create a MongoDB Atlas database).
2. In `backend/`, copy `.env.example` to `.env`, set `MONGODB_URI`, then run `npm install` and `npm run dev`.
3. In `frontend/`, copy `.env.example` to `.env`, set `VITE_API_URL=http://localhost:5000`, then run `npm install` and `npm run dev`.
4. Open the Vite URL shown in the terminal.

The database name in the connection URI should be `CampusLostFoundDB`; Mongoose stores reports in the `items` collection.

## API

- `GET/POST /api/items`
- `GET/PUT/DELETE /api/items/:id`
- `GET /api/dashboard`
- `GET /api/health`

## Deploy to Render

The root `render.yaml` defines a Node web service and a static React site. Push this repository to GitHub and create a Blueprint in Render from that repository. Set `MONGODB_URI` on the backend service to a MongoDB Atlas connection string for `CampusLostFoundDB`. The Blueprint passes Render’s backend URL to the frontend build through `VITE_API_URL`.

Never commit `.env` files or database secrets. Render deployment requires a connected GitHub repository and Render account.
