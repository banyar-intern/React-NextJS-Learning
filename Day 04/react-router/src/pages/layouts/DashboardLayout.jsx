import React from 'react'
import { useNavigate } from "react-router-dom";
import { Navigate } from 'react-router';
import { Outlet } from 'react-router'

export default function DashboardLayout() {
const isLoggedIn = false;
if(!isLoggedIn) {
    return <Navigate to="/login"/>
}
  return (
    <div>
        DashboardLayout
        <Outlet />
    </div>
  )
}
