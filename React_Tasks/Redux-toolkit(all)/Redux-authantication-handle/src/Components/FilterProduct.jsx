import { Hand, SquareStack } from "lucide-react";
import React, { Suspense, useState } from "react";

const FilterProduct = ({prod,getFilterProduct})=>{
const[input,setInput]=useState("")
const[categoryInp,setCategoryInp]=useState("")

function filterProducts(){
let filteredProduct=prod.filter((elem)=>{
    return  elem.title?.toLowerCase().includes(input.toLowerCase().trim())
})
getFilterProduct(filteredProduct)
}
function filterCategory(val){
   let categoryProd= prod.filter((elem)=>{
        return elem.category?.toLowerCase()===val
    });
getFilterProduct(categoryProd)
}



return ( <div className="flex flex-col gap-4 rounded-xl border border-[#352A54] bg-[#1E1730] p-5 sm:flex-row">


  <input
  onChange={(e)=>{
    setInput(e.target.value)
    filterProducts()


  }}
    type="text"
    placeholder="Search products..."
    className="w-full rounded-lg border border-[#352A54] bg-[#291F45] px-4 py-3 text-sm text-[#F1EEF9] outline-none placeholder:text-[#9A93B5] focus:border-[#2FE6D6]"
  />

  <select
  value={categoryInp}
   onChange={(e)=>{
    let value=e.target.value
        setCategoryInp(value)

filterCategory(value)
  }} className="cursor-pointer rounded-lg border border-[#352A54] bg-[#291F45] px-4 py-3 text-sm text-[#F1EEF9] outline-none focus:border-[#2FE6D6]">
    <option value="fragrances">Fragrances</option>
    <option value="furniture">Furniture</option>
    <option value="beauty">Beauty</option>
  </select>

</div>

);
};

export default FilterProduct;
