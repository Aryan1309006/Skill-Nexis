# Skill Nexis MERN Stack Internship Submissions

![Internship](https://img.shields.io/badge/Skill%20Nexis-4--Week%20Internship-blue)
![Track](https://img.shields.io/badge/Track-Full%20Stack%20Development%20(MERN)-green)
![Status](https://img.shields.io/badge/Status-Week%203%20Completed-success)

A collection of projects completed during the **4-Week Full Stack Development (MERN) Internship** at [Skill Nexis](https://www.skillnexis.in/).

This repository documents the learning journey through frontend fundamentals, backend development, and full-stack MERN integration. Each project is organized by week and demonstrates concepts practiced during the internship.

---

## Repository Structure

```text
Skill Nexis/
├── WEEK 1 – Frontend Fundamentals/
│   ├── 01-Personal-Portfolio/
│   ├── 02-React-Components-Practice/
│   └── 03-React-Blog-UI/
├── WEEK 2 – Backend Development/
│   ├── 1. User Authentication +TO-DO/
│   ├── 2. Note App/
│   └── 3. ShopFlow/
├── WEEK 3 – Full Stack Integration/
│   ├── 1. Full Stack To-Do Application/
│   ├── 2.Image Upload/
│   └── TaskManager/
└── WEEK 4 – (To be added)
```

---

## Internship Progress

| Week | Focus | Status |
|---|---|---|
| Week 1 | Frontend Fundamentals and React | Completed |
| Week 2 | Backend Development with Node.js, Express, and MongoDB | Completed |
| Week 3 | Full Stack Integration | Completed |
| Week 4 | To be added | Not started |

---

## Week 1 – Frontend Fundamentals

### 1. Personal Portfolio Website

A responsive personal portfolio created using HTML, CSS, and a small amount of JavaScript.

- Sticky responsive navigation
- Home, skills, education, projects, and contact sections
- Smooth scrolling and mobile navigation
- Responsive portfolio layout
- Project cards and contact form UI

**Technologies:** HTML5, CSS3, JavaScript

**Project Folder:** [01-Personal-Portfolio](./WEEK%201%20%E2%80%93%20Frontend%20Fundamentals/01-Personal-Portfolio/)

---

### 2. React Components Practice

A React practice application built with Vite to understand reusable components and state management.

- Reusable Header, Card, Button, Form, and Footer components
- Props and dynamic list rendering
- Controlled form inputs
- Validation and success feedback
- State updates with `useState`

**Technologies:** React 19, Vite, JavaScript, CSS

**Project Folder:** [02-React-Components-Practice](./WEEK%201%20%E2%80%93%20Frontend%20Fundamentals/02-React-Components-Practice/)

---

### 3. React Blog UI

A responsive blog interface that uses local JSON data for posts, search, and category filtering.

- 10 locally stored blog posts
- Reusable blog post cards
- Live, case-insensitive search
- Category filtering
- Combined filter results and empty states
- Read-more preview modal

**Technologies:** React 19, Vite, JavaScript, CSS, JSON

**Project Folder:** [03-React-Blog-UI](./WEEK%201%20%E2%80%93%20Frontend%20Fundamentals/03-React-Blog-UI/)

---

## Week 2 – Backend Development

### 1. Notes Management API

A RESTful notes API built with Node.js, Express, MongoDB, and Mongoose. The API uses JWT authentication and ensures that users can only access notes they own.

- User registration and login
- Password hashing with bcrypt
- JWT authentication middleware
- User profile retrieval
- Create, read, update, and delete notes
- MongoDB data persistence
- Ownership-based note access
- Environment-based configuration

**Technologies:** Node.js, Express 5, MongoDB, Mongoose, JWT, bcrypt, CORS, dotenv

**Main API Routes:**

- `POST /api/users/register`
- `POST /api/users/login`
- `GET /api/users/profile`
- `POST /api/notes/addnote`
- `GET /api/notes/getnotes`
- `GET /api/notes/getnote/:id`
- `PUT /api/notes/updatenote/:id`
- `DELETE /api/notes/deletenote/:id`

**Project Folder:** [Note App](./WEEK%202%20%E2%80%93%20Backend%20Development/2.%20Note%20App/)

---

### 2. User Authentication and To-Do API

A backend API that combines user authentication with a complete To-Do task workflow.

- User registration and login
- Password hashing with bcrypt
- JWT authentication middleware
- User profile retrieval
- Create and retrieve To-Do tasks
- Update task details
- Update task completion status
- Delete tasks
- MongoDB data persistence

**Technologies:** Node.js, Express 5, MongoDB, Mongoose, JWT, bcrypt, CORS, dotenv

**Main API Routes:**

- `POST /api/users/register`
- `POST /api/users/login`
- `GET /api/users/profile`
- `POST /api/todos/addtodo`
- `GET /api/todos/gettodos`
- `PUT /api/todos/updatetodo/:id`
- `PATCH /api/todos/updatetodo/:id`
- `DELETE /api/todos/deletetodo/:id`

**Project Folder:** [User Authentication +TO-DO](./WEEK%202%20%E2%80%93%20Backend%20Development/1.%20User%20Authentication%20+TO-DO/)

---

## Week 3 – Full Stack Integration

### 1. Full Stack To-Do Application

A React client and Express/MongoDB API for authenticated, user-specific to-do management.

- Register and sign in with JWT authentication
- Create, list, edit, complete, and delete personal to-dos
- Protected routes, session persistence, and responsive Tailwind interface
- API health endpoint

**Technologies:** React 19, Vite 8, Tailwind CSS 4, Axios, Node.js, Express 5, MongoDB, Mongoose, JWT

**Project Folder:** [Full Stack To-Do Application](./WEEK%203%20%E2%80%93%20Full%20Stack%20Integration/1.%20Full%20Stack%20To-Do%20Application/)

### 2. Image Upload

A React image-upload and gallery application backed by an Express API.

- Preview and upload image files
- Validate image type and enforce a 2 MB upload limit
- View uploaded images in a gallery
- Store uploads on the backend filesystem and serve them as static files

**Technologies:** React 19, Vite 8, Tailwind CSS 4, Axios, Node.js, Express 5, Multer

**Project Folder:** [Image Upload](./WEEK%203%20%E2%80%93%20Full%20Stack%20Integration/2.Image%20Upload/)

### 3. Task Manager

A MERN task-management application with authentication, task ownership, and a dashboard.

- Register, sign in, and view a personal task dashboard
- Create, read, update, and delete tasks
- Filter tasks by status, priority, search term, and overdue state
- Validate requests and protect task routes

**Technologies:** React 18, Vite 5, Tailwind CSS 3, React Router, Node.js, Express 4, MongoDB, Mongoose, JWT

**Project Folder:** [TaskManager](./WEEK%203%20%E2%80%93%20Full%20Stack%20Integration/TaskManager/)

---

## Technologies

### Completed in Weeks 1–3

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Multer](https://img.shields.io/badge/Multer-333333?style=for-the-badge)

### Full-Stack Integration

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Full MERN Stack](https://img.shields.io/badge/Full%20MERN%20Stack-Integration%20Projects-orange?style=for-the-badge)

---

## Getting Started

### Personal Portfolio

No installation is required:

```bash
cd "WEEK 1 – Frontend Fundamentals/01-Personal-Portfolio"
```

Open `index.html` directly in a browser.

### React Projects

Node.js and npm are required for the Vite projects. ShopFlow and the Week 3 Vite 8 projects require Node.js 20.19+ or 22.12+; check each README for project-specific setup.

```bash
cd "WEEK 1 – Frontend Fundamentals/02-React-Components-Practice"
npm install
npm run dev
```

To run the React blog UI:

```bash
cd "WEEK 1 – Frontend Fundamentals/03-React-Blog-UI"
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

### Week 2 Backend Projects

Node.js, npm, and a running MongoDB instance or MongoDB Atlas connection are required.

```powershell
cd "WEEK 2 – Backend Development/2. Note App"
npm install
Copy-Item .example.env .env
npm run dev
```

To run the authentication and To-Do API:

```powershell
cd "WEEK 2 – Backend Development/1. User Authentication +TO-DO"
npm install
Copy-Item .example.env .env
npm run dev
```

Set `MONGO_URI` and `JWT_SECRET` in each `.env` file before starting the servers. The `.example.env` files contain the required variable names.

### Week 3 Full-Stack Projects

The To-Do Application and TaskManager require MongoDB. For each, install the server and client dependencies in separate terminals, configure the server `.env` from its example file, then start both applications with `npm run dev`.

For the To-Do Application:

```powershell
cd "WEEK 3 – Full Stack Integration/1. Full Stack To-Do Application/server"
npm install
Copy-Item .example.env .env
npm run dev
```

In another terminal:

```powershell
cd "WEEK 3 – Full Stack Integration/1. Full Stack To-Do Application/client"
npm install
npm run dev
```

TaskManager uses `server/.env.example` as its environment template. Image Upload does not require MongoDB; install dependencies in its `backend` and `frontend` folders and run `npm run dev` in each. See each project's README for environment details and exact setup steps.

---

## Learning Outcomes

- Built semantic and accessible HTML layouts
- Styled responsive interfaces with CSS
- Added JavaScript interactions
- Created reusable React components
- Used props for component configuration
- Rendered dynamic data from arrays and JSON
- Managed UI state with React Hooks
- Implemented search and filtering
- Set up applications with Vite
- Organized frontend projects for maintainability
- Built REST APIs with Node.js and Express
- Modeled application data with MongoDB and Mongoose
- Connected Express servers to MongoDB
- Implemented JWT-based authentication
- Secured password data with bcrypt
- Created protected routes with authentication middleware
- Implemented CRUD operations
- Used environment variables for configuration
- Connected React clients to backend APIs
- Built authenticated full-stack task management applications
- Uploaded and served image files with Multer

---

## Internship Organization

- **Organization:** [Skill Nexis](https://www.skillnexis.in/)
- **Program:** 4-Week Full Stack Developer (MERN) Internship
- **Repository:** Internship assignments and practical submissions

---

## Author

**Aryan Patil**

---

## License

This repository is for internship learning and educational purposes.
