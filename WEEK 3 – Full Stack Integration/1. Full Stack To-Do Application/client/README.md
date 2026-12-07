# Full Stack To-Do Application - Client

The React frontend for the full-stack to-do application. It supports account registration and sign-in, protected task management, and responsive layouts.

## Requirements

- Node.js 20.19+ or 22.12+ (required by Vite 8)
- npm
- The application API running locally or at the URL configured in `VITE_API_URL`

## Setup

From this directory, install dependencies and start the development server:

```powershell
npm install
npm run dev
```

By default, the client connects to `http://localhost:5000/api`. To use another API URL, create a `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

Use `npm run build` to create a production build, `npm run preview` to preview it, and `npm run lint` to run ESLint.
