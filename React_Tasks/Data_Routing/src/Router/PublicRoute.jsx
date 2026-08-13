import React from 'react'
import { Navigate, Outlet } from 'react-router'

const PublicRoute = () => {

    let isLoggedin=localStorage.getItem("isLoggedIn")


 if(isLoggedin==="true"){
    return <Navigate to="/main/home" replace />
}

  return <Outlet/>
}

export default PublicRoute