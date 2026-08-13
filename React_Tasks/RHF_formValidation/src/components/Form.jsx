
import React, { useState } from "react";
import { useForm } from "react-hook-form";
const Form = ({userdata,setUserData, setToggle}) => {


const {
register,
handleSubmit,
reset,
formState:{errors}

} =useForm({
    mode:"onChange"
});

function formSubmit(data){
    setUserData([...userdata,data]);
    setToggle(false)
    reset();

}

// console.log("errors" , errors)

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6">
        <h2 className="text-2xl font-bold text-center mb-6">
          Create User
        </h2>

        <form onSubmit={handleSubmit(formSubmit)}className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium mb-2">Name</label>
            <input
            {...register("name",{
                required:"name is required",
          
            }
            )}
              type="text"
              placeholder="Enter your name"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />
            {
                    errors.name  &&  <p className="text-red-500">{errors.name.message}</p>

            }

          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input
            {...register("email",{
                required:"email is required",
        
             
             pattern: {
  value: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
  message: "Enter a valid email",
}
             
            })}
              type="email"
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />
{errors.email &&  <p className="text-red-500">{errors.email.message}</p>
}

          </div>




            <div>
            <label className="block text-sm font-medium mb-2">Phone : </label>
            <input
            {...register("mobile",{
                required:"mobile number is required",
                minLength:{
                    value:10,
                    message:"minimum 10 digits are required"
                },
                  maxLength:{
                    value:10,
                    message:"maximim 10 digits are required"
                },
//               pattern: {
//   value: /^[6-9]\d{9}$/,
//   message: "Enter a valid 10-digit mobile number",
// }
            })}
              type="number"
              placeholder="Enter your mobile number"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />
{
    errors.mobile && <p className="text-red-500">{errors.mobile.message}</p>

}
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Image URL
            </label>
            <input
            {...register("image",{
                required:"image is required"
            })}
              type="url"
              placeholder="Enter image URL"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />
{errors.image && <p className="text-red-500">{errors.image.message}</p>
}
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition"
          >
            Add User
          </button>
        </form>
      </div>
    </div>
  );
};

export default Form;