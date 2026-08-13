import React from 'react'
import { Navigate } from 'react-router';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { useState } from 'react';
const useAuth = () => {
      const [registeredUser, setRegisteredUser] = useState(() => {
        return JSON.parse(localStorage.getItem("users")) || [];
      });
     const navigate = useNavigate();
    
      const {
         register,
         handleSubmit,
         reset,
         formState: { errors },
       } = useForm({
         mode: "onChange",
       });

    //    login logic
     
       function loginFormSubmit(data) {
         const registeredUser =
           JSON.parse(localStorage.getItem("users")) || [];
     
         const isUser = registeredUser.find(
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
     
         alert("Login Successful!");
     
         reset();
         navigate("/main/home");
       }


       
  function registterFormSubmit(data) {
    const isUserExist = registeredUser.find(
      (user) => user.email === data.email
    );

    if (isUserExist) {
      alert("User already exists!");
      return;
    }

    const updatedUsers = [...registeredUser, data];

    setRegisteredUser(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));

    alert("Registration Successful!");
    reset();
  }
     
 
  return {
navigate,
register,
         handleSubmit,
         reset,
         errors,
         loginFormSubmit,
         registterFormSubmit
  }
}

export default useAuth