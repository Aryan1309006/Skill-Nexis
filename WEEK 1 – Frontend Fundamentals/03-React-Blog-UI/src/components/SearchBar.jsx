// SearchBar component with controlled input and a clear search button
function SearchBar({ searchQuery, onSearchChange, onClearSearch }) {
  return (
    <div className="search-bar">
      <label htmlFor="blog-search" className="visually-hidden">
        Search blog posts
      </label>
      <input
        id="blog-search"
        type="text"
        className="search-input"
        placeholder="Search posts by title or description..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      {/* Show clear button only when the user has typed something */}
      {searchQuery && (
        <button
          type="button"
          className="clear-search-btn"
          onClick={onClearSearch}
        >
          Clear
        </button>
      )}
    </div>
  );
}

export default SearchBar;
