import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "../index.css";
import "./bomb.css";
import { BombPage } from "./bomb-page";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BombPage />
  </StrictMode>,
);
