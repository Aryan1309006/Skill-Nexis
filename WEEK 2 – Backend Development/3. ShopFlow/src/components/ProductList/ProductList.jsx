import { useState } from "react";
import ProductCard from "../ProductCard/ProductCard";
import styles from "./ProductList.module.css";

function ProductList({ products, shoppingList, onAddToList }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const categories = ["All", ...new Set(products.map((item) => item.category))];

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const query = searchTerm.trim().toLowerCase();
    const matchesSearch =
      query === "" ||
      product.name.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  const getProductQuantityInList = (productId) => {
    const existingItem = shoppingList.find((item) => item.id === productId);
    return existingItem ? existingItem.quantity : 0;
  };

  const handleResetFilters = () => {
    setSelectedCategory("All");
    setSearchTerm("");
  };

  return (
    <section className={styles.wrapper}>
      <div className={styles.controls}>
        <div className={styles.categoryTabs} role="tablist" aria-label="Product categories">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
              className={`${styles.categoryButton} ${
                selectedCategory === category ? styles.activeCategory : ""
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className={styles.searchBox}>
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search products..."
            aria-label="Search products"
            className={styles.searchInput}
          />
        </div>
      </div>

      <p className={styles.resultCount}>
        Showing <strong>{filteredProducts.length}</strong> of {products.length} products
      </p>

      {filteredProducts.length === 0 ? (
        <div className={styles.emptyState}>
          <h3>No matching products found</h3>
          <p>Try clearing your search text or selecting another category.</p>
          <button
            type="button"
            onClick={handleResetFilters}
            className={styles.resetButton}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className={styles.grid}>
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToList={onAddToList}
              listQuantity={getProductQuantityInList(product.id)}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default ProductList;
