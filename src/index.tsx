import React from "react";
import { createRoot } from "react-dom/client";
import StudentRunTests from "./StudentRunTests";

const container = document.getElementById("root");
if (container) {
  const root = createRoot(container);
  root.render(<StudentRunTests />);
} else {
  console.warn("No #root element found. Create an HTML file with <div id=\"root\"></div>");
}
