# TaskFlow – MERN Task Management Application

TaskFlow is a full-stack task management application built with the MERN stack. It helps users organize daily work, track task completion, search and filter tasks, and manage due dates.

## Features

- User registration and login
- JWT-based authentication
- MongoDB persistence
- Create, view, edit, and delete tasks
- Mark tasks as completed or pending
- Search tasks by title
- Filter tasks by status (All, Pending, Completed)
- Set and edit task due dates and times
- Dashboard with task progress overview

## Tech Stack

**Frontend**
- React
- Vite
- React Router
- Axios
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- CORS and dotenv

## Project Structure

```text
TaskFlow/
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   └── package.json
├── README.md
└── TaskFlow_Presentation.pptx
```

## Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/TaskFlow.git
cd TaskFlow
```

### 2. Configure the backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
```

Start the backend:

```bash
node server.js
```

### 3. Configure the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Log in |
| GET | `/api/tasks` | Get authenticated user's tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

Task endpoints require a valid JWT bearer token.

## Production Build

From the frontend folder:

```bash
npm run build
```

The production files are generated in `frontend/dist`.

## Deployment Notes

GitHub is used to host the source code. To make the full-stack application accessible online, deploy the frontend and backend to hosting services separately (for example, a static frontend host and a Node.js backend host), then configure the frontend API base URL and production environment variables.

- Set `MONGO_URI` and `JWT_SECRET` as backend hosting environment variables.
- Set the frontend API base URL to the deployed backend URL.
- Configure backend CORS to allow the deployed frontend origin.
- Never commit `.env`, database credentials, JWT secrets, or access tokens.

## Security

The `.env` file should remain private. Before pushing to GitHub, confirm that `.env` is listed in `.gitignore`. Commit an `.env.example` containing placeholder values only.

## Author

**Your Name**

Replace this with your name, GitHub profile, repository URL, and live demo URL before submission.
