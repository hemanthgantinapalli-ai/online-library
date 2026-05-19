import { Link } from "react-router-dom";

export default function BookCard({ book }) {
  return (
    <div className="card">
      <div className="card-badge">{book.category}</div>
      <h3 className="card-title">{book.title}</h3>
      <p className="card-author">By {book.author}</p>
      <div className="card-rating">⭐ {book.rating} / 5</div>
      <p className="card-desc">
        {book.description ? book.description.substring(0, 80) + "..." : "No description available."}
      </p>
      <Link to={`/book/${book.id}`} className="btn-secondary">
        View Details ➔
      </Link>
    </div>
  );
}
