import { useForm } from "react-hook-form"
import { useNavigate } from "react-router"
import { useDispatch } from "react-redux"
import { loginUserAction } from "../state/authAction"
export let useAuth=()=>{
let navigate=useNavigate()
let dispatch=useDispatch()
let {
    handleSubmit,
    reset,
    register,
    formState:{errors}

}=useForm()

// login user


 function loginData(data){
dispatch(loginUserAction(data))

reset()



}






//** */ register

function registerData(data){
    console.log(data)
}

return {
    handleSubmit,
    register,
    errors,
    loginData,
    registerData,
    navigate
}

}

