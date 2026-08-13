import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../Components/Navbar'

const MainLayout = () => {
  return (
    <div>
        <Navbar/>
        
      <div className='bg-[#120E1B]/95 pt-10 px-5'>
          <div className='min-h-screen text-white mx-auto max-w-7xl w-full  '>
            <Outlet/>
        </div>
      </div>
    </div>
  )
}

export default MainLayout