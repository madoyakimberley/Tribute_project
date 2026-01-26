import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import GithubUsers from "./3GitHubUsers/Index";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <GithubUsers />
  </StrictMode>,
);
