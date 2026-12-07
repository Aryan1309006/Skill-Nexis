import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import styles from "./Navbar.module.css";

function Navbar({ shoppingListCount, pendingCount }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleCloseMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className={styles.header}>
      <nav className={styles.navbar} aria-label="Primary Navigation">
        <Link to="/" className={styles.brand} onClick={handleCloseMenu}>
          <span className={styles.logoIcon} aria-hidden="true">
            SF
          </span>
          <div className={styles.brandText}>
            <span className={styles.brandName}>ShopFlow</span>
            <span className={styles.brandTagline}>Smart Shopping &amp; Tasks</span>
          </div>
        </Link>

        <button
          type="button"
          className={styles.menuButton}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <ul className={`${styles.navLinks} ${menuOpen ? styles.navLinksOpen : ""}`}>
          <li>
            <NavLink
              to="/"
              end
              onClick={handleCloseMenu}
              className={({ isActive }) =>
                isActive ? `${styles.link} ${styles.activeLink}` : styles.link
              }
            >
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/shop"
              onClick={handleCloseMenu}
              className={({ isActive }) =>
                isActive ? `${styles.link} ${styles.activeLink}` : styles.link
              }
            >
              Browse Shop
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/shopping-list"
              onClick={handleCloseMenu}
              className={({ isActive }) =>
                isActive ? `${styles.link} ${styles.activeLink}` : styles.link
              }
            >
              <span>Shopping List</span>
              {shoppingListCount > 0 && (
                <span
                  className={styles.badge}
                  title={`${shoppingListCount} items (${pendingCount} pending)`}
                >
                  {shoppingListCount}
                </span>
              )}
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
