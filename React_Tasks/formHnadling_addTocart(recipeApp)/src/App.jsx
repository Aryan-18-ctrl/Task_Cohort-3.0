import React, { useState } from 'react'
import Navbar from './Components/Navbar'
import { Route,Routes } from 'react-router'
import { ToastContainer } from 'react-toastify'
import Approutes from './Routes/Approutes'
const App = () => {

  return (
  <div>
      <Navbar/>

    <Approutes/>
       

          <ToastContainer 
          autoClose={2000}
/>

  </div>
  )
}

export default App