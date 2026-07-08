import { Navigate } from "react-router-dom";
import { getUser, isAuthenticated } from "../utils/auth";

// Wrap a page with this to require login (and optionally a specific role)
function ProtectedRoute({ role, children }) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  const user = getUser();

  if (role && user?.role !== role) {
    // Logged in, but wrong role for this page — send them to their own dashboard
    const home = user?.role === "warden" ? "/warden" : "/student";
    return <Navigate to={home} replace />;
  }

  return children;
}

export default ProtectedRoute;
