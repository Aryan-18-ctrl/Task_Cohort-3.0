import { createContext } from "react";
import {useState} from 'React'

export let MyContext=createContext();
export function ContextProvider({children}){


const[isCardComp,setIsCradComp]=useState(false)
const [user,setUser]=useState(JSON.parse(localStorage.getItem("userData"))||[])
const[updateCard,setUpdateCard]=useState(null);

return <MyContext.Provider value={{isCardComp,setIsCradComp,user,setUser,updateCard,setUpdateCard}}>
{children}
</MyContext.Provider>


} 

