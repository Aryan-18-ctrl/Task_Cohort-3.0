import React, { use, useEffect } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import AuthLayout from '../app/Layout/AuthLayout'
import RegisterPage from '../features/auth/ui/components/pages/RegisterPage'
import LoginPage from '../features/auth/ui/components/pages/LoginPage'
import { useDispatch } from 'react-redux'
import MainLayout from '../app/Layout/MainLayout'
import ProductPage from '../features/product/ui/components/pages/ProductPage'
import Cart from '../features/cart/ui/components/pages/Cart'
import OrderPage from '../features/orders/ui/pages/OrderPage'
import PublicProtected from './PublicProtected'
import MainProtected from './MainProtected'
import { hydrateUserAction } from '../features/auth/state/authAction'
import About from '../shared/ui/components/pages/About'
import Home from '../shared/ui/components/pages/Home'
const AppRoute = () => {
let dispatch=useDispatch()

let  hydrate=async()=>{
 

     dispatch(hydrateUserAction())

}
useEffect(()=>{
    hydrate()

},[])

let router=createBrowserRouter([{
element:<PublicProtected/>,
children:[
    {
    path:"/"    ,
    element:<AuthLayout/>,
    children:[
        {
            path:"/",
            element:<LoginPage/>
        },
          {
            path:"/register",
            element:<RegisterPage/>
        }

    ]

}
]

}
,

{
    element:<MainProtected/>,
    children:[
        {
    path:'/main',
    element:<MainLayout/>,
    children:[
        {
        path:"",
        element:<Home/>,
        
    },
    {
        path:"about",
        element:<About/>,
        
    },
        
        
        {
        path:"products",
        element:<ProductPage/>,
        
    },
    {
        path:"cart",
        element:<Cart/>,
        
    },
    {
        path:"orders",
        element:<OrderPage/>,
        
    }

]
}
    ]
}


])

  return (
        <RouterProvider router={router}/>
    
  )
}

export default AppRoute