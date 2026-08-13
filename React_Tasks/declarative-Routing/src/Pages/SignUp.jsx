import React from "react";
import { NavLink } from "react-router";
import { User, Mail, Lock, ArrowRight } from "lucide-react";
import { useForm } from "react-hook-form";
import { useState } from "react";
const SignUp = () => {

    const [registerUser, setRegisterUser] = useState(() => {
  return JSON.parse(localStorage.getItem("users")) || [];
});
const {handleSubmit,
    reset,
    register,
    formState: { errors },

}=useForm({
    mode:"onChange"
})

function formData(data){

    let isRegister=registerUser.some((elem)=>{
        return elem.email===data.email
    })
    if(isRegister){
alert("user already exists")
return 
    }

let userDt=[...registerUser,data]
    setRegisterUser(userDt)
localStorage.setItem("users",JSON.stringify(userDt))
reset()
}


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-5">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        
        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Create Account 🚀
          </h1>
          <p className="text-gray-500 mt-2">
            Sign up to get started
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(formData)} className="space-y-5">

          {/* Name */}
          <div>
            <label className="block text-gray-700 mb-2 font-medium">
              Full Name
            </label>

            <div className="flex items-center border rounded-lg px-3 focus-within:border-cyan-500">
              <User size={18} className="text-gray-400" />
              <input
              {...register("name",{
                required:"name is required",
                minLength:{
                    value:3,
                    message:"minimun 3 char requires"
                }
              })}
                type="text"
                placeholder="Enter your full name"
                className="w-full p-3 outline-none"
              />

            </div>
                                        {errors.name&&<p className="text-red-600">{errors.name?.message}</p>}

          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-700 mb-2 font-medium">
              Email
            </label>

            <div className="flex items-center border rounded-lg px-3 focus-within:border-cyan-500">
              <Mail size={18} className="text-gray-400" />
              <input
               {...register("email",{
                required:"email is required",
              
              })}
                type="email"
                placeholder="Enter your email"
                className="w-full p-3 outline-none"
              />

            </div>
                                        {errors.email&&<p className="text-red-600">{errors.email?.message}</p>}

          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-700 mb-2 font-medium">
              Password
            </label>

            <div className="flex items-center border rounded-lg px-3 focus-within:border-cyan-500">
              <Lock size={18} className="text-gray-400" />
              <input
               {...register("password",{
                  required: "Password is required",
    minLength: {
      value: 4,
      message: "Password must be at least 8 characters long",
    },
   
              })}
                type="password"
                placeholder="Create a password"
                className="w-full p-3 outline-none"
              />
            </div>
                          {errors.password&&<p  className="text-red-600">{errors.password?.message}</p>}

          </div>


          {/* Sign Up Button */}
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-white py-3 rounded-lg font-semibold transition"
          >
            Create Account
            <ArrowRight size={18} />
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-gray-600 mt-6">
          Already have an account?{" "}
          <NavLink
            to="/"
            className="text-cyan-600 font-semibold hover:underline"
          >
            Sign In
          </NavLink>
        </p>
      </div>
    </div>
  );
};

export default SignUp;