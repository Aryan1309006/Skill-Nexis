import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./ShoppingList.module.css";

function ShoppingList({
  shoppingList,
  onIncreaseQty,
  onDecreaseQty,
  onTogglePurchased,
  onDeleteItem,
  onClearPurchased
}) {
  const [filter, setFilter] = useState("all");

  const pendingItems = shoppingList.filter((item) => !item.purchased);
  const purchasedItems = shoppingList.filter((item) => item.purchased);

  const visibleItems = shoppingList.filter((item) => {
    if (filter === "pending") return !item.purchased;
    if (filter === "purchased") return item.purchased;
    return true;
  });

  const totalExpenditure = shoppingList.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (shoppingList.length === 0) {
    return (
      <section className={styles.emptyState}>
        <h2>Your Shopping List is Empty</h2>
        <p>
          Browse available products in the shop and click{" "}
          <strong>Add to Shopping List</strong> to start planning your purchases.
        </p>
        <Link to="/shop" className={styles.shopCta}>
          Browse Products
        </Link>
      </section>
    );
  }

  return (
    <section className={styles.container}>
      <div className={styles.toolbar}>
        <div className={styles.filterTabs} role="tablist" aria-label="Filter shopping items">
          <button
            type="button"
            role="tab"
            aria-selected={filter === "all"}
            onClick={() => setFilter("all")}
            className={`${styles.filterTab} ${filter === "all" ? styles.activeTab : ""}`}
          >
            All ({shoppingList.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === "pending"}
            onClick={() => setFilter("pending")}
            className={`${styles.filterTab} ${
              filter === "pending" ? styles.activeTab : ""
            }`}
          >
            Pending ({pendingItems.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === "purchased"}
            onClick={() => setFilter("purchased")}
            className={`${styles.filterTab} ${
              filter === "purchased" ? styles.activeTab : ""
            }`}
          >
            Purchased ({purchasedItems.length})
          </button>
        </div>

        {purchasedItems.length > 0 && (
          <button
            type="button"
            onClick={onClearPurchased}
            className={styles.clearButton}
          >
            Clear Purchased
          </button>
        )}
      </div>

      {visibleItems.length === 0 ? (
        <div className={styles.noFilteredResults}>
          <p>
            No {filter} items right now. Switch tabs above or add more products from the{" "}
            <Link to="/shop">Shop</Link>.
          </p>
        </div>
      ) : (
        <ul className={styles.list}>
          {visibleItems.map((item) => (
            <li
              key={item.id}
              className={`${styles.itemCard} ${
                item.purchased ? styles.itemPurchased : ""
              }`}
            >
              <div className={styles.itemMain}>
                <input
                  type="checkbox"
                  checked={item.purchased}
                  onChange={() => onTogglePurchased(item.id)}
                  aria-label={`Mark ${item.name} as purchased`}
                  className={styles.checkbox}
                />

                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name}
                    className={styles.thumbnail}
                  />
                )}

                <div className={styles.itemInfo}>
                  <Link to={`/products/${item.id}`} className={styles.itemName}>
                    {item.name}
                  </Link>
                  <div className={styles.itemMeta}>
                    <span>${item.price.toFixed(2)} each</span>
                    <span
                      className={`${styles.statusBadge} ${
                        item.purchased ? styles.badgePurchased : styles.badgePending
                      }`}
                    >
                      {item.purchased ? "Purchased" : "Pending"}
                    </span>
                  </div>
                </div>
              </div>

              <div className={styles.itemControls}>
                <div className={styles.qtyGroup}>
                  <button
                    type="button"
                    onClick={() => onDecreaseQty(item.id)}
                    disabled={item.quantity <= 1}
                    aria-label={`Decrease quantity of ${item.name}`}
                    className={styles.qtyButton}
                  >
                    −
                  </button>
                  <span className={styles.qtyValue} aria-label="Quantity">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => onIncreaseQty(item.id)}
                    aria-label={`Increase quantity of ${item.name}`}
                    className={styles.qtyButton}
                  >
                    +
                  </button>
                </div>

                <span className={styles.subtotal}>
                  ${(item.price * item.quantity).toFixed(2)}
                </span>

                <button
                  type="button"
                  onClick={() => onTogglePurchased(item.id)}
                  className={styles.toggleButton}
                >
                  {item.purchased ? "Mark Pending" : "Mark Purchased"}
                </button>

                <button
                  type="button"
                  onClick={() => onDeleteItem(item.id)}
                  aria-label={`Delete ${item.name}`}
                  className={styles.deleteButton}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <footer className={styles.summaryBar}>
        <div className={styles.summaryStats}>
          <span>
            Pending: <strong>{pendingItems.length}</strong>
          </span>
          <span>
            Purchased: <strong>{purchasedItems.length}</strong>
          </span>
        </div>
        <div className={styles.totalCost}>
          Total Expenditure: <strong>${totalExpenditure.toFixed(2)}</strong>
        </div>
      </footer>
    </section>
  );
}

export default ShoppingList;
