// COMPONENT: Navbar
// The bar at the top of every page.
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import Button from "./Button";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate(); // lets us change the page from code

  // EVENT HANDLER: runs when the Logout button is clicked
  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        LocalLoop
      </Link>

      {/* CONDITIONAL RENDERING: the links only show when a user is logged in */}
      {user && (
        <div className="nav-links">
          {/* Link changes the page without reloading the browser */}
          <Link to="/">Discover</Link>
          <Link to="/profile">Profile</Link>
          <Button variant="secondary" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
