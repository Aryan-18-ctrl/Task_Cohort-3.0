import React from 'react'
import Login from './Components/Login'
import Register from './Components/Register'
import { useState } from 'react'
import Card from './Components/Card'
const App = () => {
      const[formData,setFormData]=useState({
    name:"",
    email:"",
    url:"",
    password:""

})
  const [users,setUsers]=useState([]);
// const [isLoggedIn, setisLoggedIn] = useState(true)

  return (
   <div className='bg-gray-100 px-2'>
    {/* {
// isLoggedIn ? <Login setisLoggedIn={setisLoggedIn} />:<Register setisLoggedIn={setisLoggedIn}/>

// } */}

<Register formData={formData} setFormData={setFormData} users={users} setUsers={setUsers}/>
<div className='flex md:justify-start justify-center gap-4 flex-wrap items-center'>
 <div className="flex flex-wrap gap-5 justify-center mt-10">
  {users.map((elem, index) => (
    <Card key={index} elem={elem} />
  ))}
</div>
</div>

   </div>
  
  )
}

export default App