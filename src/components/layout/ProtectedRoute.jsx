import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/useAuth";

/**
 * Wraps any route that requires authentication.
 * On redirect, stores the intended destination in location.state.returnTo
 * so LoginPage can send the user back after a successful login.
 */
function ProtectedRoute({ children }) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ returnTo: location.pathname + location.search }}
      />
    );
  }

  return children;
}

export default ProtectedRoute;
