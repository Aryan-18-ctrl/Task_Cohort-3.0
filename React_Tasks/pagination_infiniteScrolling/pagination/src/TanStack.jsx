import React from 'react'
import { getProductApi } from './api/ProductApi'
import ProductCard from './components/ProductCard'
import {  keepPreviousData, useQuery } from '@tanstack/react-query'
import { useState } from 'react'
const TanStack = () => {
    const [pages, setPages] = useState(0)
let limit=10;
let {data,isPending,isPlaceholderData}=useQuery({
    queryKey:["products",pages],
    queryFn:()=>getProductApi(limit,pages),
    placeholderData:keepPreviousData,
})

let totalPages=Math.ceil(data?.total/limit   )
if(isPending){
    return <h1>Loading ...</h1>
}
return (
<div>
      <div style={{opacity:isPlaceholderData?0.4:1}} className='grid lg:grid-cols-4  md:grid-cols-3 sm:grid-cols-2  justify-between items-center px-12 py-6 gap-6'>
      {
        data?.products?.map((elem)=>{
          return <ProductCard product={elem} key={elem.id}/>
        })
      }
      
    </div>
    <div className="flex items-center justify-center gap-3 mt-5 ">
  <button  disabled={pages===0} onClick={()=>{
    setPages(pages-1);
    
  

  }} className="rounded-md border bg-gray-400/30 px-4 py-2 cursor-pointer">
    Previous
  </button>

  <div className="flex items-center justify-center h-10 min-w-10 px-3 py-1 rounded-md bg-indigo-600 text-white font-semibold">
{isPending?"Loading...":`   pages ${pages+1} of ${totalPages}`}
  </div>

  <button disabled={pages===totalPages-1} onClick={()=>{
    setPages(pages+1);
    
  

  }} className="rounded-md  bg-gray-400/30 border px-4 py-2 cursor-pointer
  ">
    Next
  </button>
</div>
</div>
  )
}

export default TanStack