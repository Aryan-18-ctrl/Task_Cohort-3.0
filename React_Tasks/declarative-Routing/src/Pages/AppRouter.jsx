import React from 'react'
import Home from "./Home"
import { Route,Routes } from 'react-router'
import SignIn from './SignIn'
import SignUp from './SignUp'
import Contact from './Contact'
import About from './About'
import MainRoute from './MainRoute'
import Navbar from '../Components/Navbar'
import ProtectedRoute from './ProtectedRoute'
import PublicRoute from './PublicRoute'

const AppRouter = () => {
  return (
     <Routes>
<Route element={<PublicRoute/>}>
            
<Route path="/" element={<SignIn/>}/>
<Route path="/signup" element={<SignUp/>}/>
</Route>

<Route element={<ProtectedRoute/>}>
    <Route  element={<MainRoute/>}>
        <Route path="/home" element={<Home/>}/>
                <Route path="/about" element={<About/>}/>
                <Route path="/contact" element={<Contact/>}/>
</Route>
</Route>


      </Routes>
  )
}

export default AppRouter