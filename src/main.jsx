import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Provider } from "react-redux";
import App from "./App.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.min.js";
import store from "./Utility/Store.js";
import { RouterProvider } from "react-router-dom";
import RoutingArea from "./Routes/RoutingArea.jsx";

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <RoutingArea/>
  </Provider>
);
