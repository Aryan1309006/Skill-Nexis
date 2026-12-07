# Task Manager - MERN Stack

A complete, modern, responsive Task Manager web application built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

- **Authentication**: User registration, login, JWT-based authentication, logout, persistent sessions
- **Task Management**: Full CRUD operations - create, read, update, delete tasks
- **Task Filtering**: Filter by status, priority, search by title, sort by date, filter overdue tasks
- **Dashboard**: SaaS-style dashboard with statistics, sidebar navigation, and responsive layout
- **Security**: Password hashing with bcrypt, JWT token protection, task ownership verification, CORS configuration

## Technology Stack

### Frontend
- React.js with Vite
- React Router DOM
- Tailwind CSS
- Axios for API requests
- React Hook Form for form validation
- React Hot Toast for notifications
- Lucide React icons

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcrypt.js for password hashing
- express-validator for input validation
- dotenv for environment variables
- CORS

## Project Structure

```
task-manager/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── context/        # React context (Auth)
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── App.jsx         # Main app component
│   │   └── main.jsx        # Entry point
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
├── server/                 # Express backend
│   ├── config/             # Database configuration
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Auth, validation, error handling
│   ├── models/             # Mongoose models (User, Task)
│   ├── routes/             # API routes
│   ├── .env                # Environment variables
│   ├── .env.example        # Example environment variables
│   ├── server.js           # Entry point
│   └── package.json
└── README.md
```

## API Documentation

### Authentication

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/register` | Register a new user | Public |
| POST | `/api/auth/login` | Login user | Public |
| GET | `/api/auth/me` | Get current user profile | Private |

### Tasks

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/tasks` | Get all tasks (with filtering) | Private |
| POST | `/api/tasks` | Create a new task | Private |
| GET | `/api/tasks/:id` | Get a single task | Private |
| PUT | `/api/tasks/:id` | Update a task | Private |
| DELETE | `/api/tasks/:id` | Delete a task | Private |
| PATCH | `/api/tasks/:id/status` | Update task status | Private |

### Query Parameters for GET /api/tasks

- `status` - Filter by status (Pending, In Progress, Completed)
- `priority` - Filter by priority (Low, Medium, High)
- `search` - Search by task title
- `sort` - Sort order (newest, oldest, dueDate, dueDateDesc)
- `overdue` - Filter overdue tasks (true/false)

## Installation & Setup

### Prerequisites

- Node.js 18 or higher (required by Vite 5)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Update the `.env` file with your MongoDB URI and JWT secret.

5. Start the server:
   ```bash
   npm run dev
   ```

   The server will run on `http://localhost:5000`.

### Frontend Setup

1. Navigate to the client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

   The client will run on `http://localhost:5173`.

### Production Build

```bash
cd client
npm run build
```

## Usage

1. Open your browser and go to `http://localhost:5173`
2. Register a new account or login with existing credentials
3. Create tasks from the dashboard
4. Use filters to narrow down your task list
5. Click on a task to view details, edit, or change status
6. Delete tasks when no longer needed

## Security Features

- Passwords are hashed using bcrypt with salt rounds of 10
- JWT tokens are used for authentication with configurable expiration
- All task routes are protected and verify task ownership
- Password hashes are never exposed in API responses
- Input validation using express-validator
- CORS configured to only allow requests from the frontend origin
- Secrets stored in environment variables (never hardcoded)

## License

MIT