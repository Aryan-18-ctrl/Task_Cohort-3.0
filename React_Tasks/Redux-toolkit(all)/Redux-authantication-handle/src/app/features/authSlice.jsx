import { createSlice } from "@reduxjs/toolkit";


let authSlice=createSlice({

    name:"auth",
    initialState :{

        user:null,
        isAuhenticated:false,

    }
    ,
    reducers:{

        loginUser:(state,action)=>{
            state.user=action.payload
            state.isAuhenticated=true
  }
  

    }
})


export const {loginUser}=authSlice.actions;

export default authSlice.reducer;

