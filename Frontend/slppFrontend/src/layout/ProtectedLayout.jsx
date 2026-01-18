import React, { useEffect } from "react";
import { Navigate, Outlet, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function ProtectedLayout({ allowedRoles }) {
  const navigate = useNavigate();
  const isAuthenticated = JSON.parse(localStorage.getItem("user"));
  const role = isAuthenticated?.role;

  useEffect(() => {
    if (!isAuthenticated) {
      toast.error("You are not authorized. Please log in.");
      navigate("/login");
    }
  }, [isAuthenticated, navigate]);

  const isRoleAllowed = role ? allowedRoles.includes(role) : false;

  if (!isRoleAllowed) {
    toast.error("Not Authorised");
    return <Navigate to="/login" replace />;
  }

  return isAuthenticated && isRoleAllowed  ? <Outlet /> : null;
}

export default ProtectedLayout;
