# Image Upload

A full-stack image upload and gallery application built with React, Vite, Tailwind CSS, Express, and Multer.

Users can select an image, preview it, upload it to the backend, and view every uploaded image in a responsive gallery.

## Features

- Image file selection and preview
- Client-side validation for file type and size
- Server-side image-only upload validation
- Maximum upload size of 2 MB
- Timestamped filenames to prevent collisions
- Gallery listing for uploaded images
- Direct links to open uploaded images
- Responsive interface built with Tailwind CSS
- Vite development proxies for API and uploaded files

## Tech Stack

### Frontend

- React 19
- Vite 8
- Tailwind CSS 4
- Axios

### Backend

- Node.js
- Express 5
- Multer
- dotenv

## Project Structure

```text
.
|-- frontend/
|   |-- src/
|   |   |-- App.jsx
|   |   |-- main.jsx
|   |   `-- index.css
|   |-- public/
|   `-- vite.config.js
|-- backend/
|   |-- src/
|   |   |-- controller/
|   |   |   `-- imageController.js
|   |   |-- middleware/
|   |   |   `-- imageUplode.js
|   |   `-- routes/
|   |       `-- image.route.js
|   |-- app.js
|   |-- server.js
|   |-- .env
|   `-- uplodes/
`-- README.md
```

Uploaded files are stored in `backend/uplodes/`.

## Prerequisites

- Node.js 20.19+ or 22.12+ (required by Vite 8)
- npm

## Installation

From the project root, install dependencies separately for the frontend and backend.

```powershell
cd backend
npm install

cd ..\frontend
npm install
```

## Environment Configuration

The backend reads the optional `PORT` variable from `backend/.env`.

```env
PORT=8000
```

If `PORT` is not set, the server defaults to port `8000`.

The frontend can also use `VITE_API_URL` to point to a different backend:

```env
VITE_API_URL=http://localhost:8000/api
```

During local development, the Vite server proxies `/api` and `/uploads` to `http://localhost:8000`, so this variable is optional.

## Running the Application

Open two terminal windows in the project directory.

### Start the backend

```powershell
cd backend
npm run dev
```

The API runs at `http://localhost:8000`.

### Start the frontend

```powershell
cd frontend
npm run dev
```

Open the URL shown by Vite, usually `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/uplode` | Upload an image using the `image` multipart field |
| `GET` | `/api/uplode` | Get a list of uploaded images |
| `GET` | `/uploads/:filename` | Serve an uploaded image |

### Upload an Image

Use a `multipart/form-data` request with a field named `image`.

```powershell
curl.exe -F "image=@C:\path\to\picture.jpg" http://localhost:8000/api/uplode
```

Example success response:

```json
{
  "image": "1710000000000.jpg"
}
```

## Upload Rules

- The file must have an `image/*` MIME type.
- The maximum file size is 2 MB.
- Uploaded filenames use the current timestamp and the original file extension.
- The backend creates the upload directory automatically if it does not exist.

## Available Scripts

### Frontend

```text
npm run dev      Start the Vite development server
npm run build    Create a production build
npm run preview  Preview the production build locally
npm run lint     Run ESLint
```

### Backend

```text
npm run dev      Start the server with nodemon
npm start        Start the server with Node.js
```

## Build for Production

Build the frontend:

```powershell
cd frontend
npm run build
```

The generated files are placed in `frontend/dist/`. Configure the frontend's `VITE_API_URL` before building if the backend is hosted at a separate origin.
