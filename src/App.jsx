/**
 * App.jsx
 * --------
 * Root component for the Online Library application.
 *
 * Uses a Layout wrapper pattern to conditionally render the Navbar:
 *   - All valid pages (Home, Browse, Details, Add) are wrapped in <Layout>,
 *     which includes the <Navbar />.
 *   - The 404 NotFound page is rendered WITHOUT <Layout>, so it has NO Navbar.
 *     This satisfies the assignment requirement: "The 404 page should not
 *     include the Header component."
 *
 * Routes:
 *   /                → Home page
 *   /books           → Browse all books
 *   /books/:category → Browse books filtered by category (e.g. /books/Fiction)
 *   /book/:id        → Book Details page for a single book
 *   /add             → Add Book form
 *   *                → 404 Not Found (no Navbar)
 */

import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import BrowseBooks from "./pages/BrowseBooks";
import BookDetails from "./pages/BookDetails";
import AddBook from "./pages/AddBook";
import NotFound from "./pages/NotFound";

/**
 * Layout
 * -------
 * A wrapper component that renders the Navbar above any page content.
 * Only used for valid, defined routes — NOT used for the 404 page.
 *
 * @param {React.ReactNode} children - The page component to render below the Navbar
 */
function Layout({ children }) {
  return (
    <>
      {/* Navbar is included only for pages wrapped in Layout */}
      <Navbar />
      {children}
    </>
  );
}

function App() {
  return (
    <Routes>
      {/* Home page — with Navbar */}
      <Route path="/" element={<Layout><Home /></Layout>} />

      {/* Browse all books — with Navbar */}
      <Route path="/books" element={<Layout><BrowseBooks /></Layout>} />

      {/* Browse books filtered by category — with Navbar (e.g. /books/Fiction) */}
      <Route path="/books/:category" element={<Layout><BrowseBooks /></Layout>} />

      {/* Single book details page — with Navbar */}
      <Route path="/book/:id" element={<Layout><BookDetails /></Layout>} />

      {/* Add new book form page — with Navbar */}
      <Route path="/add" element={<Layout><AddBook /></Layout>} />

      {/* 404 catch-all — rendered WITHOUT the Navbar (assignment requirement) */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;