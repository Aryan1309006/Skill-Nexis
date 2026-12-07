import { Link } from "react-router-dom";
import styles from "./Dashboard.module.css";

function Dashboard({ products, shoppingList, onTogglePurchased }) {
  const totalProducts = products.length;
  const totalListItems = shoppingList.length;
  const totalUnits = shoppingList.reduce((sum, item) => sum + item.quantity, 0);

  const purchasedItems = shoppingList.filter((item) => item.purchased);
  const pendingItems = shoppingList.filter((item) => !item.purchased);

  const purchasedCount = purchasedItems.length;
  const pendingCount = pendingItems.length;

  const totalExpenditure = shoppingList.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const purchasedExpenditure = purchasedItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const completionPercentage =
    totalListItems === 0 ? 0 : Math.round((purchasedCount / totalListItems) * 100);

  return (
    <section className={styles.dashboard}>
      <div className={styles.hero}>
        <div>
          <span className={styles.kicker}>Integrated Overview</span>
          <h1 className={styles.title}>Welcome to ShopFlow Dashboard</h1>
          <p className={styles.subtitle}>
            Browse curated products, add them directly to your shopping tasks, and track
            your purchase progress and budget in real time.
          </p>
        </div>
        <div className={styles.heroActions}>
          <Link to="/shop" className={styles.primaryButton}>
            Browse Products
          </Link>
          <Link to="/shopping-list" className={styles.secondaryButton}>
            Open Shopping List
          </Link>
        </div>
      </div>

      <div className={styles.statsGrid}>
        <article className={styles.statCard}>
          <span className={styles.statLabel}>Total Products Available</span>
          <strong className={styles.statValue}>{totalProducts}</strong>
          <span className={styles.statMeta}>Ready to browse in catalog</span>
        </article>

        <article className={styles.statCard}>
          <span className={styles.statLabel}>Total Shopping List Items</span>
          <strong className={styles.statValue}>{totalListItems}</strong>
          <span className={styles.statMeta}>{totalUnits} total units queued</span>
        </article>

        <article className={`${styles.statCard} ${styles.statSuccess}`}>
          <span className={styles.statLabel}>Purchased Items</span>
          <strong className={styles.statValue}>{purchasedCount}</strong>
          <span className={styles.statMeta}>
            ${purchasedExpenditure.toFixed(2)} completed
          </span>
        </article>

        <article className={`${styles.statCard} ${styles.statWarning}`}>
          <span className={styles.statLabel}>Pending Items</span>
          <strong className={styles.statValue}>{pendingCount}</strong>
          <span className={styles.statMeta}>Still waiting to be bought</span>
        </article>

        <article className={`${styles.statCard} ${styles.statAccent}`}>
          <span className={styles.statLabel}>Total Shopping Expenditure</span>
          <strong className={styles.statValue}>${totalExpenditure.toFixed(2)}</strong>
          <span className={styles.statMeta}>Estimated total for all list items</span>
        </article>
      </div>

      <div className={styles.panelsGrid}>
        <section className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>Shopping Task Progress</h2>
            <span className={styles.progressBadge}>{completionPercentage}% Complete</span>
          </div>
          <div
            className={styles.progressTrack}
            role="progressbar"
            aria-valuenow={completionPercentage}
            aria-valuemin="0"
            aria-valuemax="100"
          >
            <div
              className={styles.progressFill}
              style={{ width: `${completionPercentage}%` }}
            />
          </div>
          <p className={styles.panelText}>
            {totalListItems === 0
              ? "Your shopping list is currently empty. Add products from the shop to start tracking tasks."
              : `${purchasedCount} of ${totalListItems} shopping list items marked as purchased.`}
          </p>
        </section>

        <section className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>Pending Shopping Tasks</h2>
            <Link to="/shopping-list" className={styles.panelLink}>
              View All →
            </Link>
          </div>

          {pendingItems.length === 0 ? (
            <p className={styles.panelText}>
              {totalListItems === 0
                ? "No pending tasks yet. Head over to the Shop to pick items!"
                : "All items on your shopping list have been purchased!"}
            </p>
          ) : (
            <ul className={styles.taskPreviewList}>
              {pendingItems.slice(0, 4).map((item) => (
                <li key={item.id} className={styles.taskPreviewItem}>
                  <label className={styles.taskLabel}>
                    <input
                      type="checkbox"
                      checked={item.purchased}
                      onChange={() => onTogglePurchased(item.id)}
                    />
                    <span className={styles.taskName}>
                      {item.name} <strong>(×{item.quantity})</strong>
                    </span>
                  </label>
                  <span className={styles.taskPrice}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </section>
  );
}

export default Dashboard;
