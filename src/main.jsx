import React from "react";
import { createRoot } from "react-dom/client";

function App() {
  return (
    <main>
      <h1>Rillo deployment demo</h1>
      <p>Automatically deployed from GitHub</p>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
