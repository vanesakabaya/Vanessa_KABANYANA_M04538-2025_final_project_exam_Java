import { Navigate } from "react-router-dom";

const RoleProtectedRoute = ({ children, allowedRoles }) => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // 🔒 No token → redirect to login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // 🚫 Role not allowed → redirect to dashboard or home
  if (!allowedRoles.includes(role)) {
    return <Navigate to="/" replace />;
  }

  // ✅ Role allowed → show the page
  return children;
};

export default RoleProtectedRoute;
