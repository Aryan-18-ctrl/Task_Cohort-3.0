import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Form from './components/Form'
import Usercard from "./components/Usercard"
const App = () => {

const [toggle,setToggle]=useState(true)


    const[userdata,setUserData]=useState([])



  return (
 <div>
     <Navbar setToggle={setToggle}/>
     <div>
{
  toggle? <div>
              <Form userdata={userdata} setToggle={setToggle} setUserData={setUserData}/>

      </div>:
<div className="min-h-screen bg-gray-200 p-8">
  <div className="mt-30">  <Usercard userdata={userdata} setUserData={setUserData}/></div>
      
</div>
}
     </div>
 </div>

  )
}

export default App