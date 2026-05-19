import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function BookDetails() {
  const { id } = useParams();
  const book = useSelector((state) =>
    state.books.list.find((b) => b.id == id)
  );

  if (!book) {
    return (
      <div className="container error-container">
        <h2>Book Not Found 😢</h2>
        <p>The book you are looking for does not exist or has been removed.</p>
        <Link to="/books/all" className="btn-primary">
          Browse All Books
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="book-details-card">
        <Link to="/books/all" className="back-link">
          ⬅ Back to Browse
        </Link>

        <div className="book-details-grid">
          <div className="book-cover-placeholder">
            <span className="book-emoji">📖</span>
          </div>

          <div className="book-info">
            <span className="details-badge">{book.category}</span>
            <h1 className="details-title">{book.title}</h1>
            <h3 className="details-author">Written by <span>{book.author}</span></h3>

            <div className="details-rating">
              <span className="star-rating">
                {"★".repeat(Math.floor(book.rating))}
                {"☆".repeat(5 - Math.floor(book.rating))}
              </span>
              <span className="rating-text">({book.rating} / 5 rating)</span>
            </div>

            <div className="details-description">
              <h4>Synopsis</h4>
              <p>{book.description}</p>
            </div>

            <div className="details-actions">
              <button className="btn-primary" onClick={() => alert("Book borrowed successfully!")}>
                📚 Borrow Book
              </button>
              <button className="btn-outline" onClick={() => alert("Added to your wishlist!")}>
                ❤️ Add to Wishlist
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}