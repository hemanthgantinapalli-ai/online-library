/**
 * BookCard.jsx
 * -------------
 * Reusable card component that displays a summary of a single book.
 *
 * Props:
 *   book {object} - a book object with: id, title, author, category,
 *                   description, rating
 *
 * Features:
 *   - Shows category badge, title, author, and star rating
 *   - Truncates description to 80 characters to keep cards consistent in size
 *   - "View Details" button links to the Book Details page via /book/:id
 *
 * Used in:
 *   - Home.jsx (popular books section)
 *   - BrowseBooks.jsx (filtered book grid)
 */

import { Link } from "react-router-dom";

export default function BookCard({ book }) {
  return (
    <div className="card">

      {/* Category badge displayed at the top of the card */}
      <div className="card-badge">{book.category}</div>

      {/* Book title */}
      <h3 className="card-title">{book.title}</h3>

      {/* Author name */}
      <p className="card-author">By {book.author}</p>

      {/* Star rating display */}
      <div className="card-rating">⭐ {book.rating} / 5</div>

      {/* Truncated description — max 80 characters to keep cards uniform */}
      <p className="card-desc">
        {book.description
          ? book.description.substring(0, 80) + "..."
          : "No description available."}
      </p>

      {/* Link to the full Book Details page using the book's unique id */}
      <Link to={`/book/${book.id}`} className="btn-secondary">
        View Details ➔
      </Link>

    </div>
  );
}
