import { useNavigate } from "react-router"
import { useForm } from "react-hook-form"
import { useDispatch } from "react-redux"
import { loginUser } from "../app/features/authSlice"
import { useState } from "react"
import toast from "react-hot-toast"
let authHook=()=>{
    const[user,setUser]=useState(()=>JSON.parse(localStorage.getItem("registeredUser"))||[])
    let dispatch=useDispatch()
let navigate=useNavigate()
const {
    register,
    handleSubmit,
    reset,
    formState:{errors}
}=useForm()

function loginForm(data){
   let isExists= user.find((elem)=>{
        return elem.email===data.email && elem.password===data.password
    })

    if(!isExists){
        toast.error("invalid email or password")
return ;
    }

    localStorage.setItem("loggedInUser",JSON.stringify(isExists))
    navigate("/main")
    dispatch(loginUser(isExists))
        toast.success("logged in successfully")

 reset()
}


function registerForm(data){

let isExists=user.find((elem)=>{
    return elem.email===data.email
})
if(isExists){
    toast.error("user already exists");
    return ;
}
    
let updatedUser=[...user,data];
setUser(updatedUser)
localStorage.setItem("registeredUser",JSON.stringify(updatedUser))
        toast.success("user registered successfully")
        navigate("/")

reset()
}

return {
    navigate,
    register,
    handleSubmit,
    loginForm,
    registerForm,
    errors
    
}

}

export default authHook