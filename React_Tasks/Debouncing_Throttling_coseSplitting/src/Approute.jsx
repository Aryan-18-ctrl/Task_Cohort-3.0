import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Home from "./Components/Home"
import MainLayout from './Layout/MainLayout'
import { lazy,Suspense } from 'react'
import App from './App'

let About=lazy(()=>import("./Components/About.jsx"))

let Contact=lazy(()=>{return import('./Components/Contact.jsx')
})
const Approute = () => {
let router=createBrowserRouter([
{
    path:"/",
element:<MainLayout/>,
children:[{
    path:"/",
    element:<Home/>
},
{
    path:"about",
    element:<Suspense fallback={<h1>About is loading...</h1>}>
        <About/>
    </Suspense>          
}
,
{
    path:"contact",
    element:<Suspense fallback={<h1>Contact is loading...</h1>}>
        <Contact/>
    </Suspense>
},
{
    path:"app",
    element:<App/>
}



]




},

])

  return (
    <RouterProvider router={router}/>
  )
}

export default Approute