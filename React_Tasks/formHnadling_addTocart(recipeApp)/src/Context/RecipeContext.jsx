import { createContext,useState } from "react";

// consumer
export let  MyContext=createContext();


// Provider

function ContextProvider({children}){

const[recipe,setRecipe]=useState(()=>{
    return JSON.parse(localStorage.getItem("recipeData"))||[]
})

const[edit,setEdit]=useState(null)
const[cartItems,setCartItems]=useState([])

// qty increase

function qtyInc(id){

let incQty=cartItems.map((val)=>{

return val.id===id? {...val, quantity:val.quantity+1}: val
}

)
setCartItems(incQty)
}

// qty decrease 
  function qtyDec(id){

let decQty=cartItems.map((val)=>{

return val.id===id? {...val, quantity:val.quantity-1}: val 
}

).filter((val)=>{
    return val.quantity>0
})

setCartItems(decQty)



  }

   return  <MyContext.Provider value={{recipe,setRecipe,edit,setEdit,cartItems,setCartItems,qtyInc,qtyDec}}>
{children}
    </MyContext.Provider>

}

export default ContextProvider