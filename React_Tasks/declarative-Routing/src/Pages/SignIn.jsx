import React from "react";
import { NavLink, useNavigate } from "react-router";
import { Mail, Lock, ArrowRight } from "lucide-react";
import { useForm } from "react-hook-form";

const SignIn = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });

  function formData(data) {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const isUser = users.find(
      (user) =>
        user.email === data.email &&
        user.password === data.password
    );

    if (!isUser) {
      alert("Invalid Email or Password");
      return;
    }

    // Login Success
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("currentUser", JSON.stringify(isUser));

    alert("Login Successful");

    reset();
    navigate("/home");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-5">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Welcome Back 👋
          </h1>
          <p className="text-gray-500 mt-2">
            Sign in to continue
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(formData)} className="space-y-5">

          {/* Email */}
          <div>
            <label className="block text-gray-700 mb-2 font-medium">
              Email
            </label>

            <div className="flex items-center border rounded-lg px-3 focus-within:border-cyan-500">
              <Mail size={18} className="text-gray-400" />

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full p-3 outline-none"
                {...register("email", {
                  required: "Email is required",
                })}
              />
            </div>

            {errors.email && (
              <p className="text-red-600 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-700 mb-2 font-medium">
              Password
            </label>

            <div className="flex items-center border rounded-lg px-3 focus-within:border-cyan-500">
              <Lock size={18} className="text-gray-400" />

              <input
                type="password"
                placeholder="Enter your password"
                className="w-full p-3 outline-none"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 4,
                    message: "Password must be at least 4 characters",
                  },
                })}
              />
            </div>

            {errors.password && (
              <p className="text-red-600 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-white py-3 rounded-lg font-semibold transition"
          >
            Sign In
            <ArrowRight size={18} />
          </button>
        </form>

        <p className="text-center text-gray-600 mt-6">
          Don't have an account?{" "}
          <NavLink
            to="/signup"
            className="text-cyan-600 font-semibold hover:underline"
          >
            Sign Up
          </NavLink>
        </p>
      </div>
    </div>
  );
};

export default SignIn;