/**
 * Navbar.jsx
 * -----------
 * Global navigation bar component for the Online Library application.
 *
 * Features:
 *   - Brand logo linking back to the Home page
 *   - Navigation links: Home, Browse Books, Add Book
 *   - Uses NavLink (from React Router) to automatically apply an "active"
 *     CSS class to the link that matches the current URL, giving visual
 *     feedback to the user about which page they're on.
 *
 * This component is rendered inside App.jsx above the <Routes> so it
 * appears consistently on every page except the 404 Not Found page.
 */

import { NavLink, Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar-container">
      <nav className="navbar">

        {/* Brand / Logo — clicking this takes the user back to the Home page */}
        <Link to="/" className="navbar-logo">
          <span className="logo-emoji">📚</span>
          <span className="logo-text">
            Hemanth<span className="logo-subtext">Library</span>
          </span>
        </Link>

        {/* Navigation links — NavLink adds "active" class when route matches */}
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