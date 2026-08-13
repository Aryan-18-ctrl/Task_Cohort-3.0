  import React, { useState } from 'react'
import useProductApi from '../Hooks/useProductApi'
import ProductCard from '../Components/ProducctCard'
import ProductSkeleton from '../Components/productSkeleton'
import FilterProduct from '../Components/FilterProduct'
const Shop = () => {
//  let {data,isPending,error}=useProductApi() // when tanStaack

let {isLoading,productData}=useProductApi ()
const[filterProdData,setFilterProdData]=useState([])

function getFilterProduct(filterData){

setFilterProdData(filterData)
}

if (isLoading) {
  return (
<ProductSkeleton/>

  );
}
return (
  <div className=''>
      <FilterProduct prod={productData} getFilterProduct={getFilterProduct}/>

{
  filterProdData.length>0?( <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mt-6">
    {filterProdData?.map((elem) => (
      <ProductCard
        key={elem.id}
        product={elem}
      />
    ))}
  </div>):(
     <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mt-6">
    {productData?.map((elem) => (
      <ProductCard
        key={elem.id}
        product={elem}
      />
    ))}
  </div>
  )

}
 
  </div>
)
}

export default Shop