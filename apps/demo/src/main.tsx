import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Tailwind, tokens, componentes e temas entram pelo app.css.
import "./app.css";
import { App } from "./app";

const root = document.getElementById("root");
if (root) {
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
