
import React from "react";
import { Link } from "react-router";
import { useAuth } from "../../../hooks/useAuthHook";
const Register = () => {
    let {handleSubmit,registerData,register,navigate,errors}=useAuth()

  return (
    <section className="min-h-screen bg-[#120E1B] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-3xl border border-[#352A54] bg-[#1E1730] p-7 shadow-2xl sm:p-10">
        
        {/* Heading */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-[#F1EEF9]">
            Create Account
          </h1>

          <p className="mt-2 text-sm text-[#9A93B5]">
            Join BeatVerse and enjoy your music journey.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(registerData)} className="space-y-5">
          
          {/* Name */}
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium text-[#F1EEF9]"
            >
              Full Name
            </label>

            <input
        {...register("name",{
            required:"name is required"
        })}
              id="name"
              type="text"
              placeholder="Enter your full name"
              className="w-full rounded-xl border border-[#352A54] bg-[#291F45] px-4 py-3 text-[#F1EEF9] outline-none transition placeholder:text-[#9A93B5] focus:border-[#2FE6D6] focus:ring-2 focus:ring-[#2FE6D6]/20"
            />
            {errors.name && <p className="text-red-600">{errors.name?.message}</p>}
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-[#F1EEF9]"
            >
              Email Address
            </label>

            <input
            {...register("email",{
            required:"email is required"
        })}
              id="email"
              type="email"
              placeholder="Enter your email"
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
              placeholder="Create a password"
              className="w-full rounded-xl border border-[#352A54] bg-[#291F45] px-4 py-3 text-[#F1EEF9] outline-none transition placeholder:text-[#9A93B5] focus:border-[#2FE6D6] focus:ring-2 focus:ring-[#2FE6D6]/20"
            />
              {errors.password && <p className="text-red-600">{errors.password?.message}</p>}

          </div>

          {/* Register Button */}
          <button
            type="submit"
            className="w-full rounded-xl bg-[#2FE6D6] py-3 font-semibold text-[#120E1B] transition duration-200 hover:scale-[1.02] hover:bg-[#3cf5e5] active:scale-[0.98]"
          >
            Create Account
          </button>
        </form>

        {/* Login Link */}
        <p className="mt-7 text-center text-sm text-[#9A93B5]">
          Already have an account?{" "}
          
          <button
          onClick={()=>{
            navigate("/")
          }}
            className="font-semibold cursor-pointer text-[#2FE6D6] transition hover:underline"
          >
            Log in
          </button>
        </p>
      </div>
    </section>
  );
};

export default Register
