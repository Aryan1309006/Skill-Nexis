# ShopFlow – Smart Shopping & Task Manager

**ShopFlow** is an integrated React.js + Vite shopping management application where product browsing and shopping list task management work seamlessly together through shared React state.

## Features

- **Integrated Dashboard (`/`)**
  - Displays live statistics derived from React state:
    - Total products available
    - Total shopping list items (and total units queued)
    - Purchased items count and completed expenditure
    - Pending items count
    - Total shopping expenditure
  - Interactive completion progress bar and quick pending task checkboxes.

- **Product Browsing (`/shop`)**
  - Reusable `ProductCard` and `ProductList` components.
  - Category tabs (`All`, `Groceries`, `Electronics`, `Home & Kitchen`, `Personal Care`) and live search filtering.
  - Direct **Add to Shopping List** action with live "In list" quantity indicator.

- **Product Details (`/products/:id`)**
  - Dynamic routing using `useParams`.
  - Displays full-size product image, name, category, price, description, current list status, and **Add to Shopping List** button.

- **Integrated Shopping List (`/shopping-list`)**
  - Duplicate-safe adding (clicking **Add to Shopping List** for an existing product increments its quantity).
  - Increase/decrease quantity controls.
  - Toggle purchased/pending status (updates dashboard statistics automatically).
  - Filter tabs (`All`, `Pending`, `Purchased`), **Clear Purchased**, and individual **Delete** actions.
  - Persisted automatically in `localStorage` via `useEffect`.

## Technology Stack

- React.js (Functional Components, `useState`, `useEffect`)
- Vite
- JavaScript (ES6+)
- React Router DOM (`BrowserRouter`, `Routes`, `Route`, `NavLink`, `Link`, `useParams`)
- CSS Modules (`*.module.css`)
- HTML5 & CSS3

## Folder Structure

```text
public/
  images/                  # Local SVG product illustrations
src/
  components/
    Dashboard/
      Dashboard.jsx
      Dashboard.module.css
    Navbar/
      Navbar.jsx
      Navbar.module.css
    ProductCard/
      ProductCard.jsx
      ProductCard.module.css
    ProductList/
      ProductList.jsx
      ProductList.module.css
    ShoppingList/
      ShoppingList.jsx
      ShoppingList.module.css
  data/
    products.js            # Product catalog data
  pages/
    Home.jsx
    NotFound.jsx
    ProductDetails.jsx
    ProductDetails.module.css
    Shop.jsx
    ShoppingListPage.jsx
  App.jsx                  # Shared state and route configuration
  index.css                # Global styles and CSS variables
  main.jsx                 # App entry point with BrowserRouter
```

## Installation & Running Locally

1. Clone or download this repository.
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

## Testing Checklist

- [ ] Navigate to `/` and verify all 5 dashboard metrics render accurately.
- [ ] Navigate to `/shop`, filter by category, and search by keyword.
- [ ] Click **Add to Shopping List** on a product; verify badge updates and clicking again increments quantity instead of creating duplicates.
- [ ] Open `/products/:id` via a product card; verify details load and **Add to Shopping List** works.
- [ ] Navigate to `/shopping-list`, test `+` / `-` quantity buttons, toggle **Purchased/Pending**, filter tabs, and **Delete**.
- [ ] Return to `/` and confirm Purchased count, Pending count, and Total Shopping Expenditure updated dynamically.
- [ ] Refresh the page and verify `localStorage` preserves the shopping list.
- [ ] Test responsive layout at desktop, tablet, and mobile widths.

## GitHub Upload Instructions

```bash
git init
git add .
git commit -m "Build ShopFlow – Smart Shopping & Task Manager"
git branch -M main
git remote add origin https://github.com/<your-username>/shopflow.git
git push -u origin main
```
