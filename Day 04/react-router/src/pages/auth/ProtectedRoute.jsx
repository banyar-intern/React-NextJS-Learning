import React from 'react'
import { Navigate } from 'react-router';
import Login from './Login';
export default function ProtectedRoute({ children }) {
    const isLoggedIn = false;
    if(!isLoggedIn){
        return <Navigate to="/login"/>
    }
  return (
    children
  )
}
