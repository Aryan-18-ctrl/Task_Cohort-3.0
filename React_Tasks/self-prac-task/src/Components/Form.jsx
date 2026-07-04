import { useState } from "react"
import PersonCard from "./PersonCard"
function Form(){
    const [cardData,setCardData]=useState([])
    const [image,setImage]=useState("")
    const [name,setName]=useState("")
    const [profession,setProf]=useState("")
    const [bio,setBio]=useState("");

let submitHandler=(e)=>{
    e.preventDefault()


    if(image.trim()===""||name.trim()==="" || profession.trim()==="" || bio.trim()===""){
        alert("fill all fields")
        return ;
    }

    setCardData([...cardData,{
    image,
    name,
    profession,
    bio
    }]) 


                setImage("");
                setBio("")
                setName("")
                setProf("");
                                setImage("");

}

return (
    <>
    <form onSubmit={submitHandler} value={image} className="max-w-[550px] w-full bg-gray-200/50 flex flex-col gap-3 p-3 rounded-lg">
        <input value={image} onChange={(e)=>{
    setImage(e.target.value)
}}  className="border block w-full p-2 "  type="text" placeholder="Image url"></input>

<input value={name} onChange={(e)=>{
    setName(e.target.value)
}} className="border block  w-full p-2" type="text" placeholder="Enter Name"></input>
<input  value={profession} onChange={(e)=>{
    setProf(e.target.value)
}}  className="border block  w-full p-2 "type="text" placeholder="Profession"></input>
<input value={bio} onChange={(e)=>{
    setBio(e.target.value)
}}  className="border block   w-full p-2" type="text" placeholder="Bio"></input>
<button className="border px-2 py-1  w-full p-2 bg-blue-300">Create</button>

    </form>
    
      <PersonCard cardData={cardData}/> 
    
      </>
 
        
)

}

export default Form