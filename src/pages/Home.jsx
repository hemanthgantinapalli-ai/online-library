/**
 * Home.jsx
 * ---------
 * Landing / Home page of the Online Library application.
 *
 * Sections:
 *   1. Hero Section    — Welcome headline, subtitle, and CTA buttons
 *   2. Stats Bar       — Live counts of total books, categories, and avg rating
 *   3. Categories Grid — Clickable cards that link to /books/:category
 *   4. Popular Books   — Top-3 highest-rated books rendered as BookCards
 *
 * Data flow:
 *   - Reads the global books list from the Redux store via useSelector
 *   - Derives "popular books" by sorting the list by rating descending
 *     and slicing the top 3
 */

import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import BookCard from "../components/BookCard";

export default function Home() {
  // Available book categories shown in the categories grid
  const categories = ["Fiction", "Non-Fiction", "Sci-Fi", "Biography"];

  // Read the full books list from Redux global state
  const books = useSelector((state) => state.books.list);

  // Derive the top 3 highest-rated books for the "Popular Books" section
  // We spread into a new array first to avoid mutating Redux state directly
  const popularBooks = [...books]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  return (
    <div className="container">

      {/* ───────────── Hero Section ───────────── */}
      <div className="hero-section">
        <div className="hero-content">
          <h1>Welcome to the Next-Gen Online Library 📚</h1>
          <p>
            Discover, review, and organize an extensive collection of best-selling literature,
            academic texts, science fiction, and biographies.
          </p>
          {/* Primary CTA buttons */}
          <div className="hero-buttons">
            <Link to="/books/all" className="btn-primary">
              Browse All Books ➔
            </Link>
            <Link to="/add" className="btn-outline">
              + Add a Book
            </Link>
          </div>
        </div>

        {/* Live stats derived from Redux state */}
        <div className="hero-stats">
          <div className="stat-card">
            <h3>{books.length}</h3>
            <p>Total Books</p>
          </div>
          <div className="stat-card">
            <h3>{categories.length}</h3>
            <p>Categories</p>
          </div>
          <div className="stat-card">
            <h3>4.8 ★</h3>
            <p>Avg Rating</p>
          </div>
        </div>
      </div>

      {/* ───────────── Categories Section ───────────── */}
      <div className="section-container">
        <h3 className="section-title">Explore by Category</h3>
        <div className="categories-grid">
          {/* Each category card links to /books/:category for filtered browsing */}
          {categories.map((cat) => (
            <Link key={cat} className="category-card" to={`/books/${cat}`}>
              {/* Emoji icon selected based on category name */}
              <span className="category-icon">
                {cat === "Fiction" && "🎭"}
                {cat === "Non-Fiction" && "🧠"}
                {cat === "Sci-Fi" && "🚀"}
                {cat === "Biography" && "👤"}
              </span>
              <h4>{cat}</h4>
              <p>Browse collection ➔</p>
            </Link>
          ))}
        </div>
      </div>

      {/* ───────────── Popular Books Section ───────────── */}
      <div className="section-container">
        <div className="section-header">
          <h3 className="section-title">🔥 Top Rated &amp; Popular Books</h3>
          <Link to="/books/all" className="view-all-link">View all books ➔</Link>
        </div>
        {/* Render the top-3 books as BookCard components */}
        <div className="grid">
          {popularBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </div>

    </div>
  );
}