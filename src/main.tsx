import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";

// Bootstrap 5
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"; // opcional (JS de Bootstrap para tooltips, etc.)
import "bootstrap/dist/js/bootstrap.bundle.min.js"; // <- NECESARIO para Offcanvas

// Estilos propios
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
