import React from 'react'
import { Outlet } from 'react-router'
import { Navigate } from 'react-router'
const ProtectedRoute = () => {
let isLoggedInUser=localStorage.getItem("isLoggedIn")
if(isLoggedInUser!=="true"){
  return <Navigate to="/" replace />;
}
  return (
    <div>
        <Outlet/>
    </div>
  )
}

export default ProtectedRoute