import React from 'react'
import { Navigate, Outlet } from 'react-router'
const ProtectiveRoute = () => {
let isUserLoggedIn=localStorage.getItem("isLoggedIn") 


if (isUserLoggedIn !== "true") {
    return <Navigate to="/" replace />;
  }

  return <Outlet/>
}

export default ProtectiveRoute