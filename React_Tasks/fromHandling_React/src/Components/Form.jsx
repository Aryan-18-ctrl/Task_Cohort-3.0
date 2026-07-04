import React from 'react'
import { useState } from 'react';
import FormInfo from './FormInfo';
const Form = () => {
//* brute force approach

//      const [name, setName] = useState("")
// const [email, setEmail] = useState("");
// const [phone, setPhone] = useState("");
// const [password, setPassword] = useState('');
// const [dob, setDob] = useState("")
// const [gender, setGender] = useState("");

let [formData,setFormData]=useState({
    name:"",
    email:"",
    phone:"",
    password:"",
    dob:"",
    gender:""
});
console.log("rendering...")
console.log(formData)

function handleChannge(e){
     setFormData({...formData,[e.target.name]:e.target.value})
   
}




// console.log(name,email,phone,password,dob,gender)
  return (
    <div className='w-full min-h-screen bg-blue-950 flex justify-center items-center'>
        <div className='bg-black/30 backdrop-blur-2xl p-5 rounded-lg'> 
            <h1 className='text-white text-4xl  font-bold mb-8'>BANK USER REGISTRATION</h1>
            <form className='flex flex-col gap-4'>

<div>
     <label className="block text-sm font-medium text-gray-200 mb-2">Name</label>
<input name={"name"} onChange={handleChannge} type="text" placeholder='Enter Your Name . . .'  className='border border-white/50 text-white px-4 py-2 rounded-lg  w-full placeholder:text-gray-400  '></input>
</div>
<div>
    <label className="block text-sm font-medium text-gray-200 mb-2">Email : </label>
    <input name={"email"}  onChange={handleChannge} type="text" placeholder='Enter Your Email . . .'  className='border border-white/50 text-white px-4 py-2 rounded-lg  w-full placeholder:text-gray-400  '></input>

</div>
<div>
   <label className="block text-sm font-medium text-gray-200 mb-2">
  Phone No :
</label>

<input
name={"phone"}
onChange={handleChannge} 

  type="tel"
  placeholder="Enter Your Phone Number..."
  className="w-full border border-white/50 bg-transparent text-white px-4 py-2 rounded-lg placeholder:text-gray-400 focus:outline-none focus:border-blue-500"
/>
</div>

<div>
   <label className="block text-sm font-medium text-gray-200 mb-2">
  Password:
</label>

<input

name={"password"}
onChange={handleChannge} 
  type="password"
  placeholder="Enter Password..."
  className="w-full border border-white/50 bg-transparent text-white px-4 py-2 rounded-lg placeholder:text-gray-400 focus:outline-none focus:border-blue-500"
/>
</div>
<div>
   <label className="block text-sm font-medium text-gray-200 mb-2">
  DOB :
</label>

<input
name={"dob"}
onChange={handleChannge} 
  type="date"
  placeholder="Enter Date Of Birth"
  className="w-full border border-white/50 bg-transparent text-white px-4 py-2 rounded-lg placeholder:text-gray-400 focus:outline-none focus:border-blue-500"
/>
</div>
<div className='labe-groupl'>

 <label className="block text-sm font-medium text-gray-200 mb-2">
  Gender :
</label>
<div className='flex  gap-5'>
       <label  className=" text-sm flex gap-2 items-center  text-gray-200 mb-2">
  Male 

<input

value="male"
onChange={handleChannge} 

name="gender"
  type="radio"/>
  
  
</label>

 <label className=" text-sm flex gap-2 items-center  text-gray-200 mb-2">
  Female 

<input
value="female"

 onChange={handleChannge} 
name={"gender"}
  type="radio"/>
</label>
</div>

</div>





            </form>

        </div>
                    <FormInfo className="" name={formData.name} email={formData.email} phone={formData.phone} password={formData.password} dob={formData.dob} gender={formData.gender}/>

    </div>
  )
}

export default Form