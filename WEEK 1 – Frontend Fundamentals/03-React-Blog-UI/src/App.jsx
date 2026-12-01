import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import PostCard from "./components/PostCard";
import Footer from "./components/Footer";
import postsData from "./data/posts.json";

const ALL_CATEGORIES = "All Categories";

function App() {
  // Search text and selected category state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(ALL_CATEGORIES);
  // Active post for the "Read More" preview modal
  const [selectedPost, setSelectedPost] = useState(null);

  // Build unique list of categories from local JSON data
  const categories = [
    ALL_CATEGORIES,
    ...new Set(postsData.map((post) => post.category)),
  ];

  // Filter posts using both search query (case-insensitive) and selected category
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredPosts = postsData.filter((post) => {
    const matchesCategory =
      selectedCategory === ALL_CATEGORIES || post.category === selectedCategory;

    const matchesSearch =
      normalizedQuery === "" ||
      post.title.toLowerCase().includes(normalizedQuery) ||
      post.description.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesSearch;
  });

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory(ALL_CATEGORIES);
  };

  return (
    <div id="top" className="app-wrapper">
      <Header />

      <main className="container main-area">
        {/* Blog Title & Short Introduction */}
        <section className="blog-intro">
          <h1>Web Development Notes &amp; Tutorials</h1>
          <p>
            Explore beginner-friendly articles on HTML, CSS, JavaScript, React,
            and responsive design. Search by keyword or filter by topic below.
          </p>
        </section>

        {/* Search & Category Filter Controls */}
        <section className="controls-panel" aria-label="Search and filter posts">
          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onClearSearch={() => setSearchQuery("")}
          />

          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </section>

        {/* Matching Posts Count */}
        <div id="articles" className="results-summary">
          <p>
            Showing <strong>{filteredPosts.length}</strong> of{" "}
            <strong>{postsData.length}</strong> posts
            {selectedCategory !== ALL_CATEGORIES && (
              <span> in {selectedCategory}</span>
            )}
          </p>
        </div>

        {/* Blog Posts Grid or Empty State */}
        {filteredPosts.length > 0 ? (
          <section className="posts-grid">
            {filteredPosts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onReadMore={setSelectedPost}
              />
            ))}
          </section>
        ) : (
          <section className="empty-state">
            <h2>No matching posts found</h2>
            <p>
              Try a different keyword or switch back to All Categories to see all
              articles.
            </p>
            <button
              type="button"
              className="reset-btn"
              onClick={handleResetFilters}
            >
              Clear Search &amp; Filters
            </button>
          </section>
        )}
      </main>

      {/* Simple Post Preview Modal for "Read More" */}
      {selectedPost && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedPost(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-post-title"
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedPost.image}
              alt={selectedPost.title}
              className="modal-image"
            />
            <div className="modal-body">
              <span className="post-category">{selectedPost.category}</span>
              <h2 id="modal-post-title">{selectedPost.title}</h2>
              <p className="post-meta">
                By {selectedPost.author} &bull; {selectedPost.date}
              </p>
              <p className="modal-description">{selectedPost.description}</p>
              <p className="modal-note">
                This is a static article preview loaded from{" "}
                <code>src/data/posts.json</code>.
              </p>
              <button
                type="button"
                className="reset-btn"
                onClick={() => setSelectedPost(null)}
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default App;
