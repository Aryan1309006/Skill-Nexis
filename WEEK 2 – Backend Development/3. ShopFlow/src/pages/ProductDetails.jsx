import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import styles from "./ProductDetails.module.css";

function ProductDetails({ products, shoppingList, onAddToList }) {
  const { id } = useParams();
  const [justAdded, setJustAdded] = useState(false);

  const product = products.find((item) => item.id === Number(id));
  const listEntry = shoppingList.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <section className={styles.notFoundCard}>
        <h1>Product Not Found</h1>
        <p>We could not find a product matching ID &ldquo;{id}&rdquo;.</p>
        <Link to="/shop" className={styles.backButton}>
          ← Back to Shop
        </Link>
      </section>
    );
  }

  const handleAdd = () => {
    onAddToList(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 900);
  };

  return (
    <section className={styles.wrapper}>
      <Link to="/shop" className={styles.breadcrumb}>
        ← Back to Browse Shop
      </Link>

      <div className={styles.card}>
        <div className={styles.imageContainer}>
          <img src={product.image} alt={product.name} className={styles.image} />
        </div>

        <div className={styles.info}>
          <span className={styles.category}>{product.category}</span>
          <h1 className={styles.title}>{product.name}</h1>
          <p className={styles.price}>${product.price.toFixed(2)}</p>
          <p className={styles.description}>{product.description}</p>

          {listEntry && (
            <div className={styles.statusNotice}>
              Currently in your shopping list: <strong>{listEntry.quantity}</strong>{" "}
              ({listEntry.purchased ? "Purchased" : "Pending"})
            </div>
          )}

          <div className={styles.actions}>
            <button
              type="button"
              onClick={handleAdd}
              className={`${styles.addButton} ${justAdded ? styles.addedButton : ""}`}
            >
              {justAdded ? "Added to Shopping List ✓" : "Add to Shopping List"}
            </button>
            <Link to="/shopping-list" className={styles.viewListButton}>
              Go to Shopping List
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
