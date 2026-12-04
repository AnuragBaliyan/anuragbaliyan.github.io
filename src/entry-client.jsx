import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./styles/main.css";
import App from "./App";

const rootEl = document.getElementById("root");
const pageKey = rootEl?.dataset.page || "home";

if (rootEl) {
  const hasPrerendered =
    rootEl.firstElementChild !== null ||
    (rootEl.innerHTML.trim() !== "" && !rootEl.innerHTML.trim().startsWith("<!--"));

  if (hasPrerendered) {
    hydrateRoot(rootEl, <App pageKey={pageKey} />);
  } else {
    createRoot(rootEl).render(<App pageKey={pageKey} />);
  }
}
