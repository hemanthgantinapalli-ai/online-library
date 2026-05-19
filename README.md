# 📚 Online Library

A modern, responsive web application for browsing, managing, and exploring books. Built with React, Redux Toolkit, and React Router.

## ✨ Features

- **Browse Books**: View a comprehensive list of available books in the library.
- **Book Details**: Click on any book to see detailed information including author, description, and publication year.
- **Add New Books**: Easily add new books to the library system via a dedicated form.
- **Search & Filter**: Search for books by title or author and filter by categories.
- **Responsive Design**: Fully responsive UI that works perfectly on desktop, tablet, and mobile devices.
- **State Management**: Robust state management using Redux Toolkit.
- **Client-Side Routing**: Smooth navigation using React Router without page reloads.

## 🚀 Technologies Used

- **Frontend Framework**: [React 19](https://react.dev/)
- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/) & [React-Redux](https://react-redux.js.org/)
- **Routing**: [React Router v6](https://reactrouter.com/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: Modern CSS

## 🛠️ Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

You need to have Node.js installed on your machine.
- [Node.js](https://nodejs.org/) (v16.0.0 or higher recommended)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/hemanthgantinapalli-ai/online-library.git
   ```

2. **Navigate into the project directory:**
   ```bash
   cd online-library
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. Open your browser and visit `http://localhost:5173` to view the application.

## 📂 Project Structure

```
online-library/
├── public/               # Static assets
├── src/
│   ├── assets/           # Images, icons, and other assets
│   ├── components/       # Reusable React components (Navbar, BookCard, etc.)
│   ├── data/             # Dummy data / initial state for books
│   ├── pages/            # Page components (Home, BrowseBooks, AddBook, etc.)
│   ├── redux/            # Redux store and slices
│   ├── App.jsx           # Main App component
│   ├── main.jsx          # Entry point
│   └── index.css         # Global styles
├── index.html
├── package.json
└── vite.config.js
```

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
