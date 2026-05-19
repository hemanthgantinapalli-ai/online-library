import { NavLink, Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar-container">
      <nav className="navbar">
        <Link to="/" className="navbar-logo">
          <span className="logo-emoji">📚</span>
          <span className="logo-text">Hemanth<span className="logo-subtext">Library</span></span>
        </Link>

        <div className="nav-links">
          <NavLink 
            to="/" 
            className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
          >
            Home
          </NavLink>
          <NavLink 
            to="/books/all" 
            className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
          >
            Browse Books
          </NavLink>
          <NavLink 
            to="/add" 
            className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
          >
            Add Book
          </NavLink>
        </div>
      </nav>
    </header>
  );
}