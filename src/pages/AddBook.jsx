/**
 * AddBook.jsx
 * ------------
 * Add Book page — a form that allows users to add a new book to the library.
 *
 * Route: /add
 *
 * Features:
 *   - Controlled form with 5 fields: title, author, category, rating, description
 *   - Form validation: all fields are required; rating must be between 1.0 and 5.0
 *   - On valid submission: dispatches addBook() Redux action to prepend the book
 *     to the list, then redirects to /books/all so the new book appears first
 *   - Inline error messages displayed if validation fails
 *
 * State:
 *   - form   (object) — tracks all input field values
 *   - error  (string) — holds the current validation error message (or "")
 *
 * Redux:
 *   - dispatch(addBook({ ...form, id, rating })) — adds book to the global store
 *
 * Navigation:
 *   - useNavigate() is used to redirect after successful submission
 */

import { useState } from "react";
import { useDispatch } from "react-redux";
import { addBook } from "../redux/bookSlice";
import { useNavigate } from "react-router-dom";

export default function AddBook() {
  // Redux dispatch function to trigger state changes
  const dispatch = useDispatch();

  // useNavigate hook to programmatically redirect after form submission
  const navigate = useNavigate();

  // Controlled form state — all fields start empty
  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    description: "",
    rating: "",
  });

  // Validation error message — empty string means no error
  const [error, setError] = useState("");

  /**
   * handleSubmit
   * -------------
   * Handles form submission:
   *   1. Prevents default browser form reload
   *   2. Validates all fields are filled and rating is within 1.0–5.0
   *   3. Dispatches the addBook action with a unique timestamp-based ID
   *   4. Redirects to /books/all where the new book appears at the top
   */
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default page reload on form submit

    const ratingVal = parseFloat(form.rating);

    // Validation: check all fields are non-empty
    if (
      !form.title.trim() ||
      !form.author.trim() ||
      !form.category ||
      !form.description.trim() ||
      !form.rating
    ) {
      setError("❌ All fields are required! Please fill them out.");
      return; // Stop submission if any field is empty
    }

    // Validation: rating must be a valid number between 1.0 and 5.0
    if (isNaN(ratingVal) || ratingVal < 1 || ratingVal > 5) {
      setError("❌ Rating must be a valid number between 1.0 and 5.0!");
      return;
    }

    // Dispatch the addBook action — prepends the new book to the Redux list
    // Date.now() generates a unique numeric ID based on the current timestamp
    dispatch(
      addBook({
        ...form,
        id: Date.now(),
        rating: parseFloat(parseFloat(form.rating).toFixed(1)), // Round to 1 decimal
      })
    );

    // Redirect to Browse Books page — new book appears first (unshift in Redux)
    navigate("/books/all");
  };

  return (
    <div className="container form-page-container">
      <div className="form-card">

        {/* Form header */}
        <div className="form-header">
          <h2>📚 Add a New Book</h2>
          <p>Contribute to our community library by filling out the book details below</p>
        </div>

        {/* Validation error banner — only shown when `error` is non-empty */}
        {error && <div className="form-error">{error}</div>}

        {/* Book submission form */}
        <form onSubmit={handleSubmit} className="form-grid">

          {/* Title field */}
          <div className="form-group">
            <label htmlFor="title">Book Title</label>
            <input
              id="title"
              placeholder="e.g. The Great Gatsby"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="form-input"
            />
          </div>

          {/* Author field */}
          <div className="form-group">
            <label htmlFor="author">Author Name</label>
            <input
              id="author"
              placeholder="e.g. F. Scott Fitzgerald"
              value={form.author}
              onChange={(e) => setForm({ ...form, author: e.target.value })}
              className="form-input"
            />
          </div>

          {/* Category dropdown — predefined list matching the app's 4 categories */}
          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="form-select"
            >
              <option value="">-- Select a Category --</option>
              <option value="Fiction">Fiction</option>
              <option value="Non-Fiction">Non-Fiction</option>
              <option value="Sci-Fi">Sci-Fi</option>
              <option value="Biography">Biography</option>
            </select>
          </div>

          {/* Rating field — accepts decimal values between 1.0 and 5.0 */}
          <div className="form-group">
            <label htmlFor="rating">Rating (1.0 to 5.0)</label>
            <input
              id="rating"
              placeholder="e.g. 4.5"
              type="number"
              step="0.1"
              min="1"
              max="5"
              value={form.rating}
              onChange={(e) => setForm({ ...form, rating: e.target.value })}
              className="form-input"
            />
          </div>

          {/* Description textarea — spans full width via "full-width" class */}
          <div className="form-group full-width">
            <label htmlFor="description">Book Synopsis / Description</label>
            <textarea
              id="description"
              placeholder="Write a brief, engaging summary of the book's plot or themes..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={4}
              className="form-textarea"
            />
          </div>

          {/* Submit button */}
          <div className="form-actions full-width">
            <button type="submit" className="btn-primary form-submit-btn">
              ✨ Add to Library
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}