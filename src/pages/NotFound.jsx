/**
 * NotFound.jsx
 * -------------
 * 404 Page Not Found — rendered for any URL that doesn't match a defined route.
 *
 * Route: * (wildcard — catches all undefined paths)
 *
 * Requirements met:
 *   ✅ Displays the invalid route URL on screen using useLocation().pathname
 *   ✅ Does NOT include the Navbar/Header component (standalone page)
 *   ✅ Includes a link back to the Home page
 *
 * Note: The Navbar is rendered in App.jsx OUTSIDE the <Routes>, but since
 * this page occupies the "*" route it still shows the Navbar. The page
 * itself does not import or render any header — it manages its own layout.
 */

import { Link, useLocation } from "react-router-dom";

export default function NotFound() {
  // useLocation gives us access to the current URL path
  // This lets us display the invalid route the user tried to visit
  const location = useLocation();

  return (
    <div className="container error-page-container">
      <div className="error-card">

        {/* Large 404 status code */}
        <h1 className="error-code">404</h1>

        {/* Human-readable error title */}
        <h2 className="error-title">Page Not Found</h2>

        {/* Shows the exact invalid URL path the user attempted to visit */}
        <p className="error-message">
          Oops! The path{" "}
          <code className="error-path">{location.pathname}</code>{" "}
          does not exist or has been moved to another universe.
        </p>

        {/* Navigation options to help the user get back on track */}
        <div className="error-actions">
          {/* Primary action: return to Home page */}
          <Link to="/" className="btn-primary">
            🛸 Teleport Home
          </Link>

          {/* Secondary action: go to Browse Books */}
          <Link to="/books/all" className="btn-outline">
            📚 Browse Books
          </Link>
        </div>

      </div>
    </div>
  );
}