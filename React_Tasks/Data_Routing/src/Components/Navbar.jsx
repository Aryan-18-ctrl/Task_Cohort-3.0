import React from 'react'
import { NavLink } from 'react-router'
import { useLocation } from 'react-router'
import { useNavigate } from 'react-router'
const Navbar = () => {

  let navigate=useNavigate()
  return (
    <div className='border border-r-gray-400 flex flex-col gap-5 p-4'>
          <div>
        <h1 className='font-semibold text-3xl'>LOGO</h1>
      </div>
      <div className='flex flex-col justify-between h-full '>
    
      <nav className='flex flex-col gap-2'>
<NavLink
  to="/main/home"
  className={({ isActive }) =>
    isActive
      ? "text-cyan-400 border-b border-gray-400 pb-2"
      : "text-black border-b border-gray-400 pb-2"
  }
>
  Home
</NavLink >
        <NavLink  className={({ isActive }) =>
    isActive
      ? "text-cyan-400 border-b border-gray-400 pb-2"
      : "text-black border-b border-gray-400 pb-2"
  } to="/main/product">Products</NavLink>
        <NavLink  className={({ isActive }) =>
    isActive
      ? "text-cyan-400 border-b border-gray-400 pb-2"
      : "text-black border-b border-gray-400 pb-2"
  } to="/main/user">Users</NavLink>

      </nav>
        <div className=''>
          <button onClick={()=>{
localStorage.removeItem("isLoggedIn")
localStorage.removeItem("currentUser")
navigate("/")


          }} className='bg-cyan-300 px-4 py-1 cursor-pointer rounded-lg border  border-cyan-600'>Logout</button>
        </div>
      </div>
        
      
      
    </div>
  )
}

export default Navbar