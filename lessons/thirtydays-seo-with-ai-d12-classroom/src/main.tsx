import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/noto-sans-sc";

import App from "./App";
import "./styles/jr-craft-tokens.css";
import "./styles.css";
import "./styles/deck.css";
import "./styles/depth.css";
import "./styles/lesson3d.css";
import "./styles/practice.css";
import "./styles/day.css";
import "./appMode.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
