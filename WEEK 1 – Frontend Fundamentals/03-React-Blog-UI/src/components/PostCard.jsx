// Reusable PostCard component displaying a single blog post summary
function PostCard({ post, onReadMore }) {
  return (
    <article className="post-card">
      <img src={post.image} alt={post.title} className="post-image" />

      <div className="post-body">
        <span className="post-category">{post.category}</span>
        <h2 className="post-title">{post.title}</h2>
        <p className="post-description">{post.description}</p>

        <div className="post-meta">
          <span>By {post.author}</span>
          <span>{post.date}</span>
        </div>

        <button
          type="button"
          className="read-more-btn"
          onClick={() => onReadMore(post)}
        >
          Read More
        </button>
      </div>
    </article>
  );
}

export default PostCard;
