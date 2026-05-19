/**
 * BookDetails.jsx
 * ----------------
 * Book Details page — displays full information about a single selected book.
 *
 * Route: /book/:id
 *   - The `:id` URL parameter is used to look up the book in Redux state.
 *
 * Features:
 *   - Reads the book ID from the URL using useParams()
 *   - Finds the matching book from Redux store using useSelector()
 *   - Displays: title, author, category badge, star rating, and full description
 *   - "Back to Browse" link returns the user to the Browse Books page
 *   - Shows a friendly "not found" message if the book ID is invalid
 *
 * Data flow:
 *   - Reads books list from Redux store and finds the specific book by ID
 */

import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function BookDetails() {
  // Extract the book's :id from the URL (e.g. /book/3 → id = "3")
  const { id } = useParams();

  // Look up the specific book in the Redux store by matching its id
  // Note: `==` used (not `===`) to handle id being a string from URL params
  const book = useSelector((state) =>
    state.books.list.find((b) => b.id == id)
  );

  // Guard clause — if no book matches the given ID, show a friendly error UI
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

        {/* Back navigation — returns user to the Browse Books page */}
        <Link to="/books/all" className="back-link">
          ⬅ Back to Browse
        </Link>

        <div className="book-details-grid">

          {/* Visual placeholder for book cover art */}
          <div className="book-cover-placeholder">
            <span className="book-emoji">📖</span>
          </div>

          {/* Book metadata section */}
          <div className="book-info">
            {/* Category badge */}
            <span className="details-badge">{book.category}</span>

            {/* Book title — main heading of the details page */}
            <h1 className="details-title">{book.title}</h1>

            {/* Author attribution */}
            <h3 className="details-author">
              Written by <span>{book.author}</span>
            </h3>

            {/* Star rating display
                - Filled stars: repeat "★" for the integer part of the rating
                - Empty stars: repeat "☆" for the remaining slots up to 5 */}
            <div className="details-rating">
              <span className="star-rating">
                {"★".repeat(Math.floor(book.rating))}
                {"☆".repeat(5 - Math.floor(book.rating))}
              </span>
              <span className="rating-text">({book.rating} / 5 rating)</span>
            </div>

            {/* Full book description / synopsis */}
            <div className="details-description">
              <h4>Synopsis</h4>
              <p>{book.description}</p>
            </div>

            {/* Action buttons — placeholder interactions */}
            <div className="details-actions">
              <button
                className="btn-primary"
                onClick={() => alert("Book borrowed successfully!")}
              >
                📚 Borrow Book
              </button>
              <button
                className="btn-outline"
                onClick={() => alert("Added to your wishlist!")}
              >
                ❤️ Add to Wishlist
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}