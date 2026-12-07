# Full Stack To-Do Application

A full-stack task management application built with React, Express, MongoDB, and JWT authentication. Users can create an account, sign in, and manage their own to-do items.

## Features

- User registration and login
- JWT-based authentication
- Protected to-do routes
- Create, view, edit, complete, and delete tasks
- Tasks are isolated by authenticated user
- Remember-me login support
- Responsive interface built with Tailwind CSS
- Loading, error, retry, and 404 states
- REST API health check endpoint

## Tech Stack

### Frontend

- React 19
- React Router
- Vite
- Tailwind CSS
- Axios
- Lucide React

### Backend

- Node.js
- Express 5
- MongoDB
- Mongoose
- JSON Web Tokens
- bcrypt
- cookie-parser
- CORS

## Project Structure

```text
1. Full Stack To-Do Application/
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── lib/
│       ├── pages/
│       ├── service/
│       ├── App.jsx
│       └── main.jsx
└── server/
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── model/
    ├── routes/
    └── server.js
```

## Prerequisites

- Node.js 20.19+ or 22.12+ (required by Vite 8)
- npm
- MongoDB, running locally or hosted remotely

## Installation

From the project root, install the backend and frontend dependencies:

```bash
cd server
npm install

cd ../client
npm install
```

## Environment Variables

Create `server/.env` using `server/.example.env` as a template:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/todoapp
JWT_SECRET=replace-with-a-random-secret
CLIENT_URL=http://localhost:5173,http://127.0.0.1:5173
```

- `PORT`: Backend server port.
- `MONGO_URI`: MongoDB connection string.
- `JWT_SECRET`: Secret used to sign and verify JWT access tokens.
- `CLIENT_URL`: Comma-separated origins allowed by CORS. This is optional because the server also has the localhost values above as defaults.

For a different backend URL, create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

If `VITE_API_URL` is not set, the frontend uses `http://localhost:5000/api`.

## Running the Application

Start MongoDB, then run the backend in one terminal:

```bash
cd server
npm run dev
```

The API will be available at `http://localhost:5000`.

In a second terminal, start the frontend:

```bash
cd client
npm run dev
```

Open the Vite URL shown in the terminal, normally `http://localhost:5173`.

## Available Scripts

### Frontend

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

### Backend

| Command | Description |
| --- | --- |
| `npm run dev` | Start the server with Nodemon |
| `npm start` | Start the server with Node.js |

## API Reference

### Health

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | Check server health |

### Authentication

| Method | Endpoint | Authentication | Description |
| --- | --- | --- | --- |
| POST | `/api/users/register` | No | Register a user |
| POST | `/api/users/login` | No | Log in and receive a JWT |
| GET | `/api/users/profile` | Bearer token | Retrieve the current user profile |

Example registration body:

```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "strong-password"
}
```

Example login body:

```json
{
  "email": "john@example.com",
  "password": "strong-password"
}
```

### To-Dos

All to-do endpoints require `Authorization: Bearer <token>`.

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/todos/addtodo` | Create a task |
| GET | `/api/todos/gettodos` | Get tasks owned by the current user |
| PUT | `/api/todos/updatetodo/:id` | Update a task title or description |
| PATCH | `/api/todos/updatetodo/:id` | Update a task's completed status |
| DELETE | `/api/todos/deletetodo/:id` | Delete a task |

Example create-task body:

```json
{
  "title": "Complete React project",
  "description": "Finish the UI and test the API"
}
```

Example completion-update body:

```json
{
  "completed": true
}
```

