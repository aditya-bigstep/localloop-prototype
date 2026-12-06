// CUSTOM HOOK: useAuth
// A small shortcut so components can write:
//   const { user, login, logout } = useAuth();
// instead of importing useContext and AuthContext every time.
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function useAuth() {
  return useContext(AuthContext);
}

export default useAuth;
