/**
 * bookSlice.js
 * -------------
 * Redux slice for managing the books state in the Online Library app.
 *
 * This slice uses Redux Toolkit's createSlice to define:
 *   - initialState: a pre-seeded list of 9 books across 4 categories
 *   - reducers:
 *       addBook(state, action) — adds a new book to the FRONT of the list
 *         so it appears first on the Browse page after submission.
 *
 * Each book object has the shape:
 *   { id, title, author, category, description, rating }
 */

import { createSlice } from "@reduxjs/toolkit";

const bookSlice = createSlice({
  name: "books",

  // Pre-seeded dummy data representing the initial library collection
  initialState: {
    list: [
      {
        id: 1,
        title: "Atomic Habits",
        author: "James Clear",
        category: "Non-Fiction",
        description:
          "An easy & proven way to build good habits & break bad ones. Learn how tiny changes can lead to remarkable results.",
        rating: 4.8,
      },
      {
        id: 2,
        title: "Dune",
        author: "Frank Herbert",
        category: "Sci-Fi",
        description:
          "Set on the desert planet Arrakis, Dune is the story of the boy Paul Atreides, who would become the mysterious man known as Muad'Dib.",
        rating: 4.9,
      },
      {
        id: 3,
        title: "The Alchemist",
        author: "Paulo Coelho",
        category: "Fiction",
        description:
          "A mystical story of Santiago, an Andalusian shepherd boy who yearns to travel in search of a worldly treasure.",
        rating: 4.7,
      },
      {
        id: 4,
        title: "Steve Jobs",
        author: "Walter Isaacson",
        category: "Biography",
        description:
          "The exclusive, bestselling biography of Apple's co-founder Steve Jobs, based on more than forty interviews with Jobs conducted over two years.",
        rating: 4.6,
      },
      {
        id: 5,
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        category: "Fiction",
        description:
          "The unforgettable novel of a childhood in a sleepy Southern town and the crisis of conscience that rocked it.",
        rating: 4.9,
      },
      {
        id: 6,
        title: "Sapiens",
        author: "Yuval Noah Harari",
        category: "Non-Fiction",
        description:
          "A brief history of humankind, exploring how biology and history have defined us and enhanced our understanding of what it means to be human.",
        rating: 4.7,
      },
      {
        id: 7,
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        category: "Fiction",
        description:
          "A gorgeous, epic fantasy adventure of Bilbo Baggins as he goes on a quest to reclaim a lost treasure guarded by a dragon.",
        rating: 4.8,
      },
      {
        id: 8,
        title: "Elon Musk",
        author: "Walter Isaacson",
        category: "Biography",
        description:
          "The astonishingly intimate story of the most fascinating and controversial innovator of our era—a creative visionary who broke rules.",
        rating: 4.5,
      },
      {
        id: 9,
        title: "Project Hail Mary",
        author: "Andy Weir",
        category: "Sci-Fi",
        description:
          "A lone astronaut must save the earth from an extinction-level event in this gripping, scientifically detailed space adventure.",
        rating: 4.8,
      },
    ],
  },

  reducers: {
    /**
     * addBook
     * --------
     * Adds a new book to the BEGINNING of the list (unshift).
     * This ensures the newly added book appears first on the Browse Books page.
     *
     * @param {object} state   - current Redux state
     * @param {object} action  - action with `payload` being the new book object
     */
    addBook: (state, action) => {
      state.list.unshift(action.payload);
    },
  },
});

// Export the action creator for use in AddBook page
export const { addBook } = bookSlice.actions;

// Export the reducer to be registered in the store
export default bookSlice.reducer;