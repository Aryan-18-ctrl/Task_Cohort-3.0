import React from 'react'
import { createBrowserRouter } from 'react-router'
import Home from '../Pages/Home'
import { RouterProvider } from 'react-router'
import Navbar from '../Components/Navbar'
import Layout  from  './Layout'
import SignIn from '../Pages/SignIn'
import SignUp from '../Pages/SignUp'
import ProtectiveRoute from './ProtectiveRoute'
import PublicRoute from './PublicRoute'
import UsersPage from '../Pages/UsersPage'
import ProductPage from '../Pages/ProductPage'

const AppRoute = () => {

  const router = createBrowserRouter([
{

  element:<PublicRoute/>,
  children:[  {
    path: "/",
    element: <SignIn />,
  },
  {
    path: "/register",
    element: <SignUp />,
  },]


}
,
  {
    element: <ProtectiveRoute />,
    children: [
      {
        path: "/main",
        element: <Layout />,
        children: [
          {
            path: "home",
            element: <Home />,
          },
          {
            path: "product",
            element: <ProductPage />,
          },
          {
            path: "user",
            element: <UsersPage />,
          },
        ],
      },
    ],
  },
]);


  return (
<div>

 <RouterProvider router={router}/>

</div>

  )
}

export default AppRoute