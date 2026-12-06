// COMPONENT: ProtectedRoute
// This is what makes a page PRIVATE.
// If nobody is logged in, it sends the visitor to /login.
// If somebody is logged in, it shows the page (children).
import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function ProtectedRoute({ children }) {
  const { user } = useAuth();

  // CONDITIONAL RENDERING: no user means redirect instead of showing the page
  if (!user) {
    return <Navigate to="/login" />;
  }

  return children;
}

export default ProtectedRoute;
