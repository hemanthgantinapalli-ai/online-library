/**
 * BrowseBooks.jsx
 * ----------------
 * Browse Books page — displays the library's book collection with filtering.
 *
 * Features:
 *   1. Category Filtering — reads the `:category` URL param (from React Router)
 *      to automatically filter books by category. If category is "all" or absent,
 *      all books are shown.
 *   2. Search Bar — a real-time text input that further filters books by
 *      title or author (case-insensitive).
 *   3. Empty State — displays a friendly message when no books match the filters.
 *
 * Routes that render this page:
 *   /books           → shows all books
 *   /books/all       → shows all books
 *   /books/Fiction   → shows only Fiction books
 *   /books/Sci-Fi    → shows only Sci-Fi books
 *   (etc.)
 *
 * Data flow:
 *   - Books list is read from Redux store via useSelector
 *   - Local `search` state controls the search bar text
 *   - Both filters (category + search) are combined with AND logic
 */

import { useParams } from "react-router-dom";
import { useState } from "react";
import { useSelector } from "react-redux";
import BookCard from "../components/BookCard";

export default function BrowseBooks() {
  // Extract the :category URL parameter (e.g. "Fiction", "all", undefined)
  const { category } = useParams();

  // Read the full books list from Redux global state
  const books = useSelector((state) => state.books.list);

  // Local state for the search bar input value
  const [search, setSearch] = useState("");

  // Filter books by BOTH category and search query simultaneously
  const filteredBooks = books.filter((book) => {
    // Category match: pass if no category, "all", or exact category match
    const matchCategory =
      !category ||
      category.toLowerCase() === "all" ||
      book.category.toLowerCase() === category.toLowerCase();

    // Search match: check if title or author includes the search text (case-insensitive)
    const matchSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());

    // Both conditions must be true for a book to appear
    return matchCategory && matchSearch;
  });

  return (
    <div className="container">

      {/* Page header — dynamically shows the current category filter */}
      <div className="page-header">
        <h2>📚 {category ? `${category} Books` : "All Books"}</h2>
        <p>Explore our vast collection or search for a specific title/author below</p>
      </div>

      {/* Search bar — filters books in real-time by title or author */}
      <div className="search-bar-container">
        <input
          placeholder="🔍 Search by title or author..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      {/* Conditional render: show book grid OR empty-state message */}
      {filteredBooks.length > 0 ? (
        <div className="grid">
          {/* Render each matching book as a BookCard */}
          {filteredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      ) : (
        // No books matched the current filters
        <div className="no-results">
          <h3>No books found 😔</h3>
          <p>Try searching for a different title or category!</p>
        </div>
      )}

    </div>
  );
}