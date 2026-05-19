/**
 * main.jsx
 * ---------
 * Entry point for the Online Library React application.
 *
 * Responsibilities:
 *   - Wraps the app in <BrowserRouter> to enable client-side routing
 *   - Wraps the app in <Provider> to connect the Redux store globally
 *   - Mounts the root <App /> component into the #root DOM element
 */

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./redux/store";
import "./index.css";
import App from "./App.jsx";

// Mount the app — StrictMode helps catch potential issues during development
createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* BrowserRouter enables declarative, component-based routing */}
    <BrowserRouter>
      {/* Provider makes the Redux store available to all child components */}
      <Provider store={store}>
        <App />
      </Provider>
    </BrowserRouter>
  </StrictMode>
);