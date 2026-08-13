import React, {  useState } from 'react'
import Navbar from './Components/Navbar'
import UserCard from './Components/Usercard'
import Userform from './Components/Userform'
const App = () => {
    const [formData,setFormData]=useState({name:"",email:"",image:""})
const[user,setUser]=useState(()=>{
  return JSON.parse(localStorage.getItem("userData"))||[]
})


  const [toggle,setToggle]=useState(true);

// update

function handleUpdate(id){

 let goToUpdate= user.find((elem)=>{
        return elem.id===id
    })
 setFormData(goToUpdate); 




}





  return (
    <>
    <Navbar setToggle={setToggle}/>



    {
      toggle ? <div className='h-screen bg-gray-200 p-5 pt-25'>
<UserCard setToggle={setToggle} user={user}  setUser={setUser} handleUpdate={handleUpdate} setFormData={setFormData}/>
</div> : <div className='h-screen flex justify-center items-center bg-gray-200'>

  <Userform setToggle={setToggle}  formData={formData} setFormData={setFormData}  user={user} setUser={setUser}/>
</div>
    }



    </>
  )
}

export default App