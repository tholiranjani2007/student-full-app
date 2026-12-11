import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// this is the login page
// this is made by Github
function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

export default ProtectedRoute
