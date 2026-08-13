import React, { useEffect, useState } from 'react'
import { axiosInstance } from '../config/axiosInstance'
// import { useQuery} from '@tanstack/react-query'
const useProductApi = () => {
const[productData,setProductData]=useState()
const[isLoading,setIsLoading]=useState(false)
let  getData=async()=>{
try{
    setIsLoading(true)
         let res= await axiosInstance.get("/products");
         setProductData(res.data.products)
}
catch(error){
    console.log("error in product api",error)
    throw error;
}
finally{
    setIsLoading(false)
}


}

useEffect(()=>{
    getData()
},[])


// tansk stack --


// let {data,isPending,error}=useQuery({

//     queryKey:["products"],
//     queryFn:getData,
//     staleTime:1000, 
// });




//   return {
//  data,
//  isPending,
//  error
// }



return {
    productData,
    isLoading

}
  
}

export default useProductApi