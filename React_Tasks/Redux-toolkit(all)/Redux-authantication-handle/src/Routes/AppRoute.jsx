import React, { useEffect } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import AuthLayout from '../Layout/AuthLayout'
import Register from '../Pages/Register'
import MainLayout from '../Layout/MainLayout'
import Shop from '../Pages/Shop'
import Cart from '../Pages/Cart'
import Home from '../Pages/Home'
import Login from '../Pages/Login'
import MainProtected from './Protected/MainProtected'
import { useDispatch } from 'react-redux'
import { loginUser } from '../app/features/authSlice'
import PublicProtected from './Protected/PublicProtected'
const AppRoute = () => {
  let dispatch=useDispatch()

  function hydrateUser(){
    let loggedInUser =JSON.parse(localStorage.getItem("loggedInUser"))
    if(loggedInUser){
         dispatch(loginUser(loggedInUser))
    }
  }

useEffect(()=>{
    hydrateUser()

},[])
let router=createBrowserRouter([


{

  element:<PublicProtected/>,
  children:[
    {
    path:"/",
  element:<AuthLayout/>,
  children:[{
    path:"/",
    element:<Login/>
  },
  {
    path:"/register",
    element:<Register/>
  }

]

}
  ]
}
,
{

element:<MainProtected/>,
children:[{
    path:"/main",
  element:<MainLayout/>,
  children:[{
    path:"",
    element:<Home/>
  },
  {
    path:"shop",
    element:<Shop/>
  },
 {
    path:"cart",
    element:<Cart/>
  }


]
}]

}

])



  return (
    <RouterProvider router={router}/>
  )
}

export default AppRoute