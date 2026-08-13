import React from 'react'
import axios from 'axios'
import { useState } from 'react'
import { useEffect } from 'react'
const App = () => {
const [productsData, setproductsData] = useState([])
const [filterProd,setFilterProd]=useState([])
const[input,setInput]=useState("");
  let getData=async()=>{
    let response=await axios.get("https://fakestoreapi.com/products")
    setproductsData(response.data)
    setFilterProd(response.data)

  }

  useEffect(()=>{
      getData()

  },[])

  function dataFilter(){
    console.log("filter running...")
   let result= productsData.filter((elem)=>{
      return elem.title.toLowerCase().includes(input.toLowerCase().trim())
    })
    setFilterProd(result)
  }

useEffect(()=>{
let timer=setTimeout(
  ()=>{
  dataFilter()

  },2000)
  
 return ()=>{
    clearTimeout(timer)
  }
},[input])

console.log(filterProd)




  
  return (
    <div style={{paddingLeft:`${12}px`}}>
<label style={{display:"block"}}>Search Products : </label>
      <input onChange={(e)=>{
        let value=e.target.value;
        setInput(value)
     


      }} type="text" style={{padding:`${5}px` , width:`${300}px`}}></input>
{
  filterProd.map((elem)=>{
    return <h3  key={elem.id}>{elem.title}</h3>
  })
}

    </div>
  )
}

export default App