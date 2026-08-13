   import React from 'react'
import Navbar from '../Components/Navbar'
import { Outlet } from 'react-router'

const Layout = () => {
  return (
    <div className='h-screen bg-gray-200 grid grid-cols-[1fr_6fr]'>
        <Navbar/>
        <div className='p-6 bg-gray-300 overflow-auto'>
        <Outlet/>

        </div>


    </div>
  )
}

export default Layout