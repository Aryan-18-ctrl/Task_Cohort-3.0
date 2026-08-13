import React, { useEffect, useState } from 'react'
import axios from 'axios'
import ProductCard from './components/ProductCard'
const App = () => {
const[product,setProduct]=useState([]);
const [pages, setPages] = useState(0)
let limit=20;
 async  function getProducts(){
    let response=await  axios.get(`https://dummyjson.com/products?limit=${limit}&skip=${pages*limit}`)
    setProduct(response.data)
  }

  useEffect(()=>{
      getProducts()

  },[pages])
  let totalPages=Math.ceil(product.total/limit)

console.log("api calllling ..")
  return (
<div>
      <div className='grid lg:grid-cols-4  md:grid-cols-3 sm:grid-cols-2  justify-between items-center px-12 py-6 gap-6'>
      {
        product?.products?.map((elem)=>{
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
   pages {pages+1} of {totalPages}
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

export default App