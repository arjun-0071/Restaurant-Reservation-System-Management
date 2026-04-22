import React from "react";
import { Navigate } from "react-router-dom";
import { getAdminToken, validateAdminToken } from "../utils/adminAuth";

const ProtectedRoute = ({ children }) => {
  const token = getAdminToken();
  const { valid } = validateAdminToken(token);

  if (!valid) {
    localStorage.removeItem("adminToken");
    return <Navigate to="/admin/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
