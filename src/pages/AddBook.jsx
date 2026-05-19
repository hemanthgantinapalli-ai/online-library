import { useState } from "react";
import { useDispatch } from "react-redux";
import { addBook } from "../redux/bookSlice";
import { useNavigate } from "react-router-dom";

export default function AddBook() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    description: "",
    rating: "",
  });

  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const ratingVal = parseFloat(form.rating);

    if (
      !form.title.trim() ||
      !form.author.trim() ||
      !form.category ||
      !form.description.trim() ||
      !form.rating
    ) {
      setError("❌ All fields are required! Please fill them out.");
      return;
    }

    if (isNaN(ratingVal) || ratingVal < 1 || ratingVal > 5) {
      setError("❌ Rating must be a valid number between 1.0 and 5.0!");
      return;
    }

    dispatch(addBook({ 
      ...form, 
      id: Date.now(), 
      rating: parseFloat(parseFloat(form.rating).toFixed(1)) 
    }));
    navigate("/books/all");
  };

  return (
    <div className="container form-page-container">
      <div className="form-card">
        <div className="form-header">
          <h2>📚 Add a New Book</h2>
          <p>Contribute to our community library by filling out the book details below</p>
        </div>

        {error && <div className="form-error">{error}</div>}

        <form onSubmit={handleSubmit} className="form-grid">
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