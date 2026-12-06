// main.jsx is the starting point of the app.
// It takes our <App /> component and draws it inside the "root" div of index.html.
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")).render(
  // BrowserRouter turns on routing (different URLs show different pages)
  <BrowserRouter>
    {/* AuthProvider shares the logged-in user with every component inside it */}
    <AuthProvider>
      <App />
    </AuthProvider>
  </BrowserRouter>
);
