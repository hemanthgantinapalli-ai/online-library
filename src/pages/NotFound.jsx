import { Link, useLocation } from "react-router-dom";

export default function NotFound() {
  const location = useLocation();

  return (
    <div className="container error-page-container">
      <div className="error-card">
        <h1 className="error-code">404</h1>
        <h2 className="error-title">Page Not Found</h2>
        <p className="error-message">
          Oops! The path <code className="error-path">{location.pathname}</code> does not exist 
          or has been moved to another universe.
        </p>

        <div className="error-actions">
          <Link to="/" className="btn-primary">
            🛸 Teleport Home
          </Link>
          <Link to="/books/all" className="btn-outline">
            📚 Browse Books
          </Link>
        </div>
      </div>
    </div>
  );
}