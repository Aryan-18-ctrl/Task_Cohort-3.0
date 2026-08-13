import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosUInstance } from "../../../config/axios";
import toast from "react-hot-toast";
export  const  loginUserAction=createAsyncThunk(
    "/auth/login",
    async (credentials,thunkApi)=>{

        try{
            
            let response=await axiosUInstance.post("/auth/login",credentials)
                   localStorage.setItem("accessToken",response.data.accessToken);
                               toast.success("logged in")

            return response.data
        }
        catch(error){
            toast.error("login failed")
            
            return thunkApi.rejectWithValue("login failed")
        
        }

})

export const hydrateUserAction=createAsyncThunk("/auht/hydrate",
  async (_,thunkApi)=>{
         let token =localStorage.getItem("accessToken")
   
try{
    
    let res=await axiosUInstance.get("/auth/me",{
        headers: {
    'Authorization': `Bearer ${token}`
  }
    })
    return res.data;
}
catch(error){
                toast.error("unauthorized user")

   return  thunkApi.rejectWithValue("unauthorized user")
}


    }
)