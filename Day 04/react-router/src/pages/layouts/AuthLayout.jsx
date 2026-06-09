import React from 'react'
import Login from '../auth/Login'
import Register from '../auth/Register'
import { Outlet } from 'react-router';
export default function AuthLayout() {
  return (
    <div>
        AuthLayout
        <Outlet/>
    </div>
  )
}
