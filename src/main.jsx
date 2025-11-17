import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import {
  createBrowserRouter,
  createRoutesFromChildren,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import Root from "./Root.jsx";
import Movies from "./components/Movies.jsx";
import Description from "./components/Description.jsx";
import Login from "./components/Login.jsx";
import Seating from "./components/Seating.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Root />}>
      <Route path="" element={<Movies />} />
      <Route path="login" element={<Login />} />
      <Route path="movie/:id" element={<Description />} />
      <Route path="movie/:id/seats" element={<Seating />} />
    </Route>
  )
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
