// Reusable Card component that receives title, description, and image via props
function Card({ title, description, image }) {
  return (
    <article className="practice-card">
      <img src={image} alt={title} className="practice-card-image" />
      <div className="practice-card-body">
        <h3 className="practice-card-title">{title}</h3>
        <p className="practice-card-desc">{description}</p>
      </div>
    </article>
  );
}

export default Card;
