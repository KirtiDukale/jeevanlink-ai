import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {

  const adminToken = localStorage.getItem("adminToken");
  const donorToken = localStorage.getItem("donorToken");
  const hospitalToken = localStorage.getItem("hospitalToken");

  if (!adminToken && !donorToken && !hospitalToken) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;