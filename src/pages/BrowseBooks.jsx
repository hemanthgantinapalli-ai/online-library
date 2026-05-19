import { useParams } from "react-router-dom";
import { useState } from "react";
import { useSelector } from "react-redux";
import BookCard from "../components/BookCard";

export default function BrowseBooks() {
  const { category } = useParams();
  const books = useSelector((state) => state.books.list);

  const [search, setSearch] = useState("");

  const filteredBooks = books.filter((book) => {
    const matchCategory =
      !category ||
      category.toLowerCase() === "all" ||
      book.category.toLowerCase() === category.toLowerCase();

    const matchSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  return (
    <div className="container">
      <div className="page-header">
        <h2>📚 {category ? `${category} Books` : "All Books"}</h2>
        <p>Explore our vast collection or search for a specific title/author below</p>
      </div>

      <div className="search-bar-container">
        <input
          placeholder="🔍 Search by title or author..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      {filteredBooks.length > 0 ? (
        <div className="grid">
          {filteredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      ) : (
        <div className="no-results">
          <h3>No books found 😔</h3>
          <p>Try searching for a different title or category!</p>
        </div>
      )}
    </div>
  );
}