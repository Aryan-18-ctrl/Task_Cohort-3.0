import { createSlice } from "@reduxjs/toolkit";


  let  initialState={
        value:0
    }

export  const counterSlice=createSlice({
    // slice name--
name:'counter',
  initialState,

//   these are actions ---

  reducers :{

    increment:(state)=>{

        state.value+=1;

    }
,
    decrement:(state)=>{
        state.value-=1;

    }
    ,

    increaseBy5:(state,action)=>{
 state.value+=action.payload
    }

  }

})

export const {increment,decrement,increaseBy5}=counterSlice.actions

export default counterSlice.reducer
