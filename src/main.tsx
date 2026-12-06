import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./components/App.tsx";
import "./style.css";

if (!(localStorage.getItem("initialized"))) {
  localStorage.setItem("initialized", "1");
  localStorage.setItem("source", "");
  localStorage.setItem("minify-css", "1");
  localStorage.setItem("only-css", "");
  localStorage.setItem("styles", "[]");
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
