import React from "react";
import { createRoot } from "react-dom/client";

function App() {
  return (
    <main>
      <h1>Rillo deployment demo</h1>
      <p>First publication</p>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
