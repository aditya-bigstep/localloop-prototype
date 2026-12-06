// STATE MANAGEMENT with React Context.
// Many components need to know who is logged in (Navbar, pages, ProtectedRoute).
// Instead of passing "user" as a prop through every component,
// we keep it in ONE place here and let any component read it.
import { createContext } from "react";
import { users } from "../data/users";
import useLocalStorage from "../hooks/useLocalStorage";

// The context is like a shared box that components can read from
export const AuthContext = createContext(null);

// AuthProvider wraps the app (see main.jsx) and fills the box with data
export function AuthProvider({ children }) {
  // user = the logged-in user, or null if nobody is logged in.
  // Saved in localStorage so a page refresh does not log the user out.
  const [user, setUser] = useLocalStorage("localloop-user", null);

  // Check the username and password against our hardcoded users.
  // Returns true if login worked, false if it did not.
  function login(username, password) {
    const found = users.find(
      (u) => u.username === username && u.password === password
    );
    if (!found) return false;

    setUser(found);
    return true;
  }

  function logout() {
    setUser(null);
  }

  // Everything inside "value" is available to all components in the app
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
