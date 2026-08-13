import React from 'react'
import { useForm } from 'react-hook-form'
const RHF = () => {
    console.log("RHF rendering...")
const {
    register,
    handleSubmit,
    reset,
formState:{errors},
}=useForm();


function formSubmit(data){
    console.log(data)
    reset()
}

  return (
       <div  className='flex flex-col gap-4 bg-gray-50 w-90   p-5 border border-gray-200 shadow-2xl rounded'>
        <form onSubmit={handleSubmit(formSubmit)}  className="flex flex-col gap-4 p-4 ">
    <input
    {...register("productName")}
        className="border border-gray-500 rounded p-2  " type="text" placeholder='Product name'></input>

    <input 
        {...register("productPrice")}

      className="border border-gray-500 rounded p-2 " type="text" placeholder='Product price'></input>
  

    <input  
        {...register("image")}

      className="border border-gray-500 rounded p-2 " type="url" placeholder='image'></input>
<button    className='bg-blue-500 text-white p-2 rounded  font-semibold hover:bg-blue-400 transition duration-150 cursor-pointer'>CREATE</button>
</form>


    </div>
  )
}

export default RHF