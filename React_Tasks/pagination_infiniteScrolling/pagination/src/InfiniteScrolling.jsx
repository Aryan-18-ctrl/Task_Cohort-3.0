import { useInfiniteQuery } from '@tanstack/react-query'
import React from 'react'
import { getProductApi } from './api/ProductApi'
import ProductCard from './components/ProductCard'
const InfiniteScrolling = () => {
let limit=40;
let {data,isPending,fetchNextPage,hasNextPage,isFetchingNextPage}=useInfiniteQuery({
        queryKey:['products'],
        queryFn:({pageParam})=>getProductApi(limit,pageParam),
        initialPageParam:0,
getNextPageParam:(lastPage,allPage)=>{
    let loadedData=allPage.length*limit
    if(loadedData<lastPage.total-1){
        return  loadedData;

    }
    return undefined
}
})


if(isPending) 
    return  <h1>Loading...</h1>


let allProdducts=data?.pages?.flatMap((elem)=>elem.products) ?? []
console.log(allProdducts)
  return (
    <div>
           <div  className='grid lg:grid-cols-4  md:grid-cols-3 sm:grid-cols-2  justify-between items-center px-12 py-6 gap-6'>
      {
        allProdducts?.map((elem)=>{
          return <ProductCard product={elem} key={elem.id}/>
        })
      }
      
    </div>
  <div className='text-center p-5'>
     {
        hasNextPage &&
         <buton onClick={()=> fetchNextPage()}
       className="bg-blue-500 px-4 py-2 rounded cursor-pointer">
   {isFetchingNextPage?"loading...":"Load More"}  
    </buton>
     }
  </div>
    </div>
  )
}

export default InfiniteScrolling 

