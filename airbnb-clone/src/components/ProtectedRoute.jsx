import { Navigate } from "react-router-dom";

// Route guard — restricts pages to authenticated users by role
const ProtectedRoute = ({ children, adminOnly = false, hostOnly = false }) => {
  const token = localStorage.getItem("token");
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && user?.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  if (hostOnly && user?.role !== "host") {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
