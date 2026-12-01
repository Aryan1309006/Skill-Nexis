# React Components Practice

A beginner-friendly React + Vite project built to practice creating reusable components, passing props, rendering lists with `.map()`, and managing UI state with `useState`.

## Purpose

Learn how to structure an independent React application using small, reusable components (`Header`, `Footer`, `Card`, `Button`, and `Form`) without unnecessary dependencies.

## Features

- **Header (`Header.jsx`)**: Brand title, navigation links, and mobile menu toggle.
- **Card (`Card.jsx`)**: Reusable card displaying `title`, `description`, and `image` props, rendered dynamically from an array with `.map()`.
- **Button (`Button.jsx`)**: Accepts `text`, `color`, `variant` (`solid`, `outline`, `soft`), and `onClick` handler props.
- **Form (`Form.jsx`)**: Controlled `name` and `email` inputs using `useState`, basic validation, error alerts, and a success message.
- **Footer (`Footer.jsx`)**: Copyright notice, navigation links, and social links.
- **Interactive State**: Toggle an extra card dynamically, update a click counter, and list submitted form entries.

## Folder Structure

```text
02-React-Components-Practice/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── components/
    │   ├── Header.jsx
    │   ├── Footer.jsx
    │   ├── Card.jsx
    │   ├── Button.jsx
    │   └── Form.jsx
    ├── App.jsx
    ├── main.jsx
    └── index.css
```

## Setup & Run Instructions

1. Navigate to the project folder:
   ```bash
   cd 02-React-Components-Practice
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```
