import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import BookCard from "../components/BookCard";

export default function Home() {
  const categories = ["Fiction", "Non-Fiction", "Sci-Fi", "Biography"];
  const books = useSelector((state) => state.books.list);

  // Get the top 3 highest rated books
  const popularBooks = [...books]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  return (
    <div className="container">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <h1>Welcome to the Next-Gen Online Library 📚</h1>
          <p>
            Discover, review, and organize an extensive collection of best-selling literature, 
            academic texts, science fiction, and biographies.
          </p>
          <div className="hero-buttons">
            <Link to="/books/all" className="btn-primary">
              Browse All Books ➔
            </Link>
            <Link to="/add" className="btn-outline">
              + Add a Book
            </Link>
          </div>
        </div>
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

      {/* Categories Section */}
      <div className="section-container">
        <h3 className="section-title">Explore by Category</h3>
        <div className="categories-grid">
          {categories.map((cat) => (
            <Link key={cat} className="category-card" to={`/books/${cat}`}>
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

      {/* Popular Books Section */}
      <div className="section-container">
        <div className="section-header">
          <h3 className="section-title">🔥 Top Rated & Popular Books</h3>
          <Link to="/books/all" className="view-all-link">View all books ➔</Link>
        </div>
        <div className="grid">
          {popularBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </div>
    </div>
  );
}