// CategoryFilter component rendering clickable category filter buttons
function CategoryFilter({ categories, selectedCategory, onSelectCategory }) {
  return (
    <div className="category-filter" role="group" aria-label="Filter by category">
      {categories.map((category) => {
        const isActive = category === selectedCategory;

        return (
          <button
            key={category}
            type="button"
            className={`filter-btn ${isActive ? "active" : ""}`}
            onClick={() => onSelectCategory(category)}
            aria-pressed={isActive}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}

export default CategoryFilter;
