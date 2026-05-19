/**
 * store.js
 * ---------
 * Configures the central Redux store for the Online Library application.
 * 
 * The store combines all reducers and provides the global state tree.
 * Currently manages:
 *   - books: the list of all library books (from bookSlice)
 */

import { configureStore } from "@reduxjs/toolkit";
import bookReducer from "./bookSlice";

// Create and configure the Redux store with the books reducer
const store = configureStore({
  reducer: {
    books: bookReducer, // Handles all book-related state (add, list)
  },
});

export default store;