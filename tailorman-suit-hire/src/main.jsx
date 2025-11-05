import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import AppLayout from "./App.jsx";

// Your existing pages
import Home from "./pages/Home.jsx";
import Suits from "./pages/Suits.jsx";
import Pricing from "./pages/Pricing.jsx";
import Book from "./pages/Book.jsx";
import About from "./pages/About.jsx";
import Reviews from "./pages/Reviews.jsx";

import "./index.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <Home /> },   // 👈 default route = Home
      { path: "suits", element: <Suits /> },
      { path: "pricing", element: <Pricing /> },
      { path: "book", element: <Book /> },
      { path: "about", element: <About /> },
      { path: "reviews", element: <Reviews /> }, // SerpAPI reviews page
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
