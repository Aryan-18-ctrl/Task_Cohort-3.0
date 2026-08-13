import React from "react";
import { Link } from "react-router";
import { useAuth } from "../../../hooks/useAuthHook";
const Login = () => {

    let {handleSubmit,loginData,register,navigate,errors}=useAuth()


  return (
    <section className="min-h-screen bg-[#120E1B] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-3xl border border-[#352A54] bg-[#1E1730] p-7 shadow-2xl sm:p-10">
        
        {/* Heading */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-[#F1EEF9]">
            Welcome Back
          </h1>

          <p className="mt-2 text-sm text-[#9A93B5]">
            Log in to continue your music journey.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(loginData)} className="space-y-5">
          
          {/* username */}
          <div>
            <label
              htmlFor="username"
              className="mb-2 block text-sm font-medium text-[#F1EEF9]"
            >
              username
            </label>

            <input
             {...register("username",{
            required:"username is required"
        })}
              id="Username"
              type="text"
              placeholder="Enter your username"
              className="w-full rounded-xl border border-[#352A54] bg-[#291F45] px-4 py-3 text-[#F1EEF9] outline-none transition placeholder:text-[#9A93B5] focus:border-[#2FE6D6] focus:ring-2 focus:ring-[#2FE6D6]/20"
            />
                         {errors.email && <p className="text-red-600">{errors.email?.message}</p>}

          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-[#F1EEF9]"
            >
              Password
            </label>

            <input
                {...register("password",{
            required:"password is required",
            minLength:{
                value:6,
                message:"minimum 6 characters required"
            }
        })}
              id="password"
              type="password"
              placeholder="Enter your password"
              className="w-full rounded-xl border border-[#352A54] bg-[#291F45] px-4 py-3 text-[#F1EEF9] outline-none transition placeholder:text-[#9A93B5] focus:border-[#2FE6D6] focus:ring-2 focus:ring-[#2FE6D6]/20"
            />
                          {errors.password && <p className="text-red-600">{errors.password?.message}</p>}

          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full rounded-xl bg-[#2FE6D6] py-3 font-semibold text-[#120E1B] transition duration-200 hover:scale-[1.02] hover:bg-[#3cf5e5] active:scale-[0.98]"
          >
            Log In
          </button>
        </form>

        {/* Register Link */}
        <p className="mt-7 text-center text-sm text-[#9A93B5]">
          Don&apos;t have an account?{" "}
          
          <button
             onClick={()=>{
            navigate("/register")
          }}
            className="font-semibold cursor-pointer text-[#2FE6D6] transition hover:underline"
          >
            Register
          </button>
        </p>
      </div>
    </section>
  );
};

export default Login;
