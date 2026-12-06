// App.jsx decides which page to show for which URL.
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginPage from "./pages/LoginPage";
import DiscoverPage from "./pages/DiscoverPage";
import EventDetailPage from "./pages/EventDetailPage";
import ProfilePage from "./pages/ProfilePage";

function App() {
  return (
    <>
      {/* The Navbar is outside <Routes>, so it shows on every page */}
      <Navbar />

      <main className="container">
        <Routes>
          {/* PUBLIC page: anyone can open it */}
          <Route path="/login" element={<LoginPage />} />

          {/* PRIVATE pages: wrapped in ProtectedRoute, so only logged-in users get in */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <DiscoverPage />
              </ProtectedRoute>
            }
          />
          {/* ":id" is a URL parameter, e.g. /events/2 shows the event with id 2 */}
          <Route
            path="/events/:id"
            element={
              <ProtectedRoute>
                <EventDetailPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />

          {/* Any other URL: send the user back to the home page */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
