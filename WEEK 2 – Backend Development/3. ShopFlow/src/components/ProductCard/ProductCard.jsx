import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./ProductCard.module.css";

function ProductCard({ product, onAddToList, listQuantity = 0 }) {
  const [justAdded, setJustAdded] = useState(false);

  const handleAddClick = () => {
    onAddToList(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 900);
  };

  return (
    <article className={styles.card}>
      <Link to={`/products/${product.id}`} className={styles.imageLink}>
        <img
          src={product.image}
          alt={product.name}
          className={styles.image}
          loading="lazy"
        />
      </Link>

      <div className={styles.body}>
        <div className={styles.metaRow}>
          <span className={styles.category}>{product.category}</span>
          {listQuantity > 0 && (
            <span className={styles.inListBadge}>In list: {listQuantity}</span>
          )}
        </div>

        <Link to={`/products/${product.id}`} className={styles.titleLink}>
          <h3 className={styles.title}>{product.name}</h3>
        </Link>

        <p className={styles.description}>{product.description}</p>

        <div className={styles.footer}>
          <span className={styles.price}>${product.price.toFixed(2)}</span>

          <div className={styles.actions}>
            <Link to={`/products/${product.id}`} className={styles.detailsLink}>
              Details
            </Link>
            <button
              type="button"
              onClick={handleAddClick}
              className={`${styles.addButton} ${justAdded ? styles.addedButton : ""}`}
            >
              {justAdded ? "Added ✓" : "Add to Shopping List"}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
