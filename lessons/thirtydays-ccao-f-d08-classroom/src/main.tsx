import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/noto-sans-sc";

import App from "./App";
import "./styles/jr-craft-tokens.css";
import "./styles.css";
import "./styles/deck.css";
import "./styles/depth.css";
import "./appMode.css";
import "./cert.css";
import "./blocks.css";
import "./lesson.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
