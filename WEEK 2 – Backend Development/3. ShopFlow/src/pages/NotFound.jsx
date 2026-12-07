import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="notFoundBox">
      <h1>404 – Page Not Found</h1>
      <p>The page you are looking for does not exist in ShopFlow.</p>
      <div className="notFoundActions">
        <Link to="/" className="btnPrimary">
          Back to Dashboard
        </Link>
        <Link to="/shop" className="btnSecondary">
          Browse Shop
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
