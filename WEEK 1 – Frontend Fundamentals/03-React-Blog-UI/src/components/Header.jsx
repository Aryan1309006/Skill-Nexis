import { useState } from "react";

// Responsive Header component for the blog application
function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="blog-header">
      <div className="container header-content">
        <a href="#top" className="blog-logo">
          DevNotes<span>Blog</span>
        </a>

        <button
          type="button"
          className="nav-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        <nav className={`blog-nav ${menuOpen ? "open" : ""}`}>
          <a href="#top" onClick={() => setMenuOpen(false)}>
            Home
          </a>
          <a href="#articles" onClick={() => setMenuOpen(false)}>
            Articles
          </a>
          <a href="#footer" onClick={() => setMenuOpen(false)}>
            About
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
