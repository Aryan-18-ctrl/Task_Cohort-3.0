import React  from 'react'
import ProductCard from '../ProductCard'
import { useProductHook } from '../../../hooks/useProductHook'
import ProductCardSkeleton from '../ProductCardSkeleton'
import FilterProduct from '../FilterProduct'
import { CloudDownload } from 'lucide-react'
const ProductPage = () => {

let {data,isPending,setFilterInput,filterInput,productCategory,setCategory,page,setPage}=useProductHook()
let totalPages=Math.ceil(data?.total/10);
  return (
    <div>
            <FilterProduct setFilterInput={setFilterInput} filterInput={filterInput} setCategory={setCategory}/>
 <div className='grid lg:grid-cols-4 md:grid-cols-3 grid-cols-2 gap-6'>


{
  isPending ? (
    Array.from({ length: 8 }).map((_, index) => (
      <ProductCardSkeleton key={index} />
    ))
  ):
  productCategory.isPending ? (
    Array.from({ length: 8 }).map((_, index) => (
      <ProductCardSkeleton key={index} />
    ))
  )
: productCategory.data?.products?.length > 0 ? (
    productCategory?.data?.products?.map((product) => (
      <ProductCard
        key={product.id}
        product={product}
      />
    ))
  ) : (
    data.products?.map((product) => (
      <ProductCard
        key={product.id}
        product={product}
      />
    ))
  )
}
    </div>
    <div className='flex justify-center gap-4 items-center mt-8'>
      <button onClick={()=>{
        setPage(prev=>prev-1)
      }} disabled={page===0} style={{opacity:page==0?"0.6":"1"}}  className='bg-blue-600/70 rounded-lg px-4 py-2 text-white  shadow-gray-500 cursor-pointer'>prev</button>
      <p className='text-white text-[18px]'>{isPending?"loading...":`page ${page+1} of ${totalPages}`}</p>
      <button  style={{display:page==totalPages-1?"none":"block"}}  onClick={()=>{
        setPage(prev=>prev+1)
      }} className='bg-blue-600/70 rounded-lg px-4 py-2 text-white  shadow-gray-500 cursor-pointer '>next</button>
    </div>
    </div>
   
  )
}

export default ProductPage