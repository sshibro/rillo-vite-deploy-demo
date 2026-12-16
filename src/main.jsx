import React from "react";
import { createRoot } from "react-dom/client";

function App() {
  return (
    <main>
      <h1>Rillo deployment demo</h1>
      <p>Built with the Rillo compiler</p>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
