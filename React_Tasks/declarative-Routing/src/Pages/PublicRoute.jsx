import React from 'react'
import { Outlet } from 'react-router';
import { Navigate } from 'react-router';
const PublicRoute = () => {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  if (isLoggedIn === "true") {
    return <Navigate to="/home" replace />;
  }

  return (
    <div>
        <Outlet/>
    </div>
  )
}

export default PublicRoute