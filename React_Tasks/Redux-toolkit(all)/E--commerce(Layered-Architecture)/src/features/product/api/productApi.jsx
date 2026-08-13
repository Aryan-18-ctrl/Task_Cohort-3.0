
import { axiosUInstance } from "../../../config/axios";


// ** Product api

export async function getProductDataApi(filteredProduct,limit,page){
    
  let search=filteredProduct!=null?`/products/search?q=${filteredProduct}`:`/products?limit=${limit}&skip=${limit*page}`

try{
    
let response=await axiosUInstance.get(search)
return (response.data)
}
catch(error){
    console.log("error in product api",error)
}



}


// ** categoryList 

export const getCategoryListApi=async ()=>{
try{
    let response=await axiosUInstance.get("products/categories");
return response.data
}
catch(error){
  console.log("error in category api",error)
}
}

// ** category  api 

export const getProductByCategoryApi=async (productcategory)=>{
try{
    let response=await axiosUInstance.get(`/products/category/${productcategory}`);
    return response.data

}
catch(error){
  console.log("error in category api",error)
}
}











