import React from 'react'
import { useSelector } from 'react-redux'
import { Outlet } from 'react-router'
import { Navigate } from 'react-router'
const PublicProtected = () => {
    let {isAuthenticated,isLoading}=useSelector((store)=>store.auth)
     if(isLoading){
        return <h1>loading data...</h1>
      }
    if(isAuthenticated){
      return   <Navigate to="/main" />
    }

  return (
    <Outlet/>
  )
}

export default PublicProtected