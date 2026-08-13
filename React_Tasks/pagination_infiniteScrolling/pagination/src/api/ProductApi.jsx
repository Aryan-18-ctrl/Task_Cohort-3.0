import axios from "axios"

export let getProductApi=async (limit,pageParam)=>{
console.log(pageParam)
let response=await axios.get(`https://dummyjson.com/products?limit=${limit}&skip=${pageParam}`)
return response.data

}


