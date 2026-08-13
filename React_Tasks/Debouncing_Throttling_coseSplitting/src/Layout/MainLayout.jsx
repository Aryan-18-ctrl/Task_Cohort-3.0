import React from 'react'
import { NavLink, Outlet } from 'react-router'

const MainLayout = () => {
  return (
    <div>
<nav  >
<NavLink to="/">
  Home
</NavLink>
<br></br>
<NavLink to="/about">
  About
</NavLink>
<br></br>
<NavLink to="/contact">
  contact
</NavLink>  
<br></br>

<NavLink to="/app">
  App
</NavLink>


</nav>
      <Outlet/>
    </div>
  )
}

export default MainLayout