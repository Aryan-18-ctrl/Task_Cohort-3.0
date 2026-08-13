import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../../shared/ui/components/Nabvar'
import Footer from '../../shared/ui/components/Footer'
const MainLayout = () => {


  return (
    <div className=' bg-gray-700'>
            <Navbar/>
        <div className='mx-auto min-h-screen  max-w-7xl py-8  px-6 sm:px-6 lg:px-8 bg-gray-700'>
            <Outlet/>

        </div>
        <Footer/>
    </div>
)
}

export default MainLayout