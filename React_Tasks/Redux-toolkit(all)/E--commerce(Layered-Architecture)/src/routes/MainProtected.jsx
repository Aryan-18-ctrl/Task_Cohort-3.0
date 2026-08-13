import React from 'react'
import { Outlet } from 'react-router'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router'
const MainProtected = () => {
      let {isAuthenticated,isLoading}=useSelector((store)=>store.auth)
     if(isLoading){
      return<h1>Loading...</h1>
     }
    if(!isAuthenticated){
       return  <Navigate to="/" />
    }

  return (
    <Outlet/>
  )
}

export default MainProtected