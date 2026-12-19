# TaskFlow — Full-Stack Task Management Application

TaskFlow is a MERN-based task management application with account registration, login, and per-user task management.

## Features
- User registration and login with JWT authentication
- Create, list, edit, complete, and delete tasks
- Task categories, due dates, search, and status filters
- Per-user task records stored in MongoDB
- Dashboard with completed and pending task statistics

## Tech stack
- Frontend: React, Vite, React Router, Axios
- Backend: Node.js, Express, Mongoose
- Database: MongoDB
- Authentication: JWT and bcryptjs

## Repository structure
- `frontend/` — React application
- `backend/` — Express API, routes, middleware, and Mongoose models
- `postman/` — API collection (if present in the repository)

## Prerequisites
- Node.js 20.19 or later
- npm
- MongoDB connection string (local MongoDB or MongoDB Atlas)

## Run locally

### 1. Backend
```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and fill in your own values:
```env
PORT=5000
MONGO_URI=mongodb_connection_string
JWT_SECRET=replace_with_a_long_random_secret
```

Start the API:
```bash
npm run dev
```
The API health endpoint is `http://localhost:5000/health`.

### 2. Frontend
Open a second terminal:
```bash
cd frontend
npm install
```

Copy `.env.example` to `.env`. For local development, the default API URL is already `http://localhost:5000/api`; set this only when using a different API:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Run:
```bash
npm run dev
```
Open the Vite URL printed in the terminal, usually `http://localhost:5173`.

## Production deployment

The frontend and backend must be deployed separately. GitHub Pages can host static frontend files, but it cannot run the Express server or MongoDB.

1. Deploy the `backend/` directory to a Node.js hosting service.
2. Configure backend environment variables `PORT`, `MONGO_URI`, and `JWT_SECRET` on that host.
3. Deploy the `frontend/` directory to a static frontend host (for example, Vercel or Netlify).
4. Set the frontend environment variable `VITE_API_BASE_URL` to the deployed backend URL ending in `/api`.
5. Configure backend CORS to allow the deployed frontend origin.
6. Test registration, login, task creation, editing, completion, deletion, and logout on the deployed site.

Do not commit real `.env` files, database credentials, JWT secrets, or access tokens.

## API routes

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register |
| POST | `/api/auth/login` | Login |
| GET | `/api/tasks` | List the signed-in user's tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

Task routes require a JWT bearer token.

## Author
**Saurabh Shukla**  
GitHub: https://github.com/Saurabh558091  
Repository: https://github.com/Saurabh558091/TaskFlow
