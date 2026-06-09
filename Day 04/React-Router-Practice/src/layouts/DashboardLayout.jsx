import React from "react";
import { Outlet } from "react-router";
import { Navigate } from "react-router";

export default function DashboardLayout() {
  const isLoggedIn = false;
  if (!isLoggedIn) return <Navigate to="/login" />;
  return (
    <div>
      Dashboard
      <Outlet />
    </div>
  );
}
