import React, { useState } from 'react'
import {useEffect } from 'react'
import ProductCard from '../Components/ProductCard'
import { axiosInstance } from '../Config/axiosInstance'
const ProductPage = () => {

  const[products,setProducts]=useState([])
    const[isLoading,setIsLoading]=useState(true)
  
    async function getUsersData(){

    try{
let res=await axiosInstance.get("/products")
setProducts(res.data)
setIsLoading(false)
    }
catch(error){
  console.log("error in product api",error)
}
  }

  console.log(products)


useEffect(()=>{
    getUsersData()

},[])
if(isLoading){
  return <div className='h-screen flex justify-center items-center text-5xl'>
    <h1>Loadig Products...</h1>
  </div>
}
  return (
    <div className='grid lg:grid-cols-4 sm:grid-cols-3   gap-5'>
      {
        products.map((elem)=>{{
          return <ProductCard product={elem} key={elem.id}/>
        }})
      }
    </div>
  )
}

export default ProductPage