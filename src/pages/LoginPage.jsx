// PAGE: LoginPage (PUBLIC - anyone can see it)
import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import InputField from "../components/InputField";
import Button from "../components/Button";

function LoginPage() {
  // STATE: what the user has typed, and the error message (empty = no error)
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { user, login } = useAuth();
  const navigate = useNavigate();

  // If the user is already logged in, skip this page
  if (user) {
    return <Navigate to="/" />;
  }

  // EVENT HANDLER: runs when the form is submitted
  function handleSubmit(e) {
    e.preventDefault(); // stop the browser from reloading the page

    const worked = login(username, password);
    if (worked) {
      navigate("/"); // go to the Discover page
    } else {
      setError("Wrong username or password");
    }
  }

  return (
    <div className="card login-card">
      <h1>Welcome to LocalLoop</h1>
      <p>Discover nearby people. Make plans. Meet in real life.</p>

      <form onSubmit={handleSubmit}>
        {/* e.target.value is the text currently inside the input */}
        <InputField
          label="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <InputField
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* CONDITIONAL RENDERING: only show the error if there is one */}
        {error && <p className="error">{error}</p>}

        <Button type="submit">Login</Button>
      </form>

      
    </div>
  );
}

export default LoginPage;
