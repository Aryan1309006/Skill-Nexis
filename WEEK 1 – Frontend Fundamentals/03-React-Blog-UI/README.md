# React Blog UI

A beginner-friendly React blog interface built with Vite, JavaScript, and CSS. All blog posts are loaded from a local JSON file (`src/data/posts.json`) with dynamic search and category filtering.

## Purpose

Practice rendering JSON data into reusable React cards, combining live case-insensitive search with category filtering, and managing UI state cleanly with `useState`.

## Features

- Responsive header with mobile menu toggle and blog introduction
- 10 sample blog posts stored locally in `src/data/posts.json`
- Reusable `PostCard` component displaying image, title, description, category, author, date, and a **Read More** preview modal
- Case-insensitive live search (`SearchBar.jsx`) matching post titles and descriptions, with a **Clear** button
- Category filter buttons (`CategoryFilter.jsx`) including **All Categories**
- Combined search + category filtering with live matching post count
- Friendly empty-state message with a reset button when no posts match
- Responsive CSS Grid layout and simple hover animations

## Folder Structure

```text
03-React-Blog-UI/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── components/
    │   ├── Header.jsx
    │   ├── PostCard.jsx
    │   ├── SearchBar.jsx
    │   ├── CategoryFilter.jsx
    │   └── Footer.jsx
    ├── data/
    │   └── posts.json
    ├── App.jsx
    ├── main.jsx
    └── index.css
```

## Setup & Run Instructions

1. Navigate to the project folder:
   ```bash
   cd 03-React-Blog-UI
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
