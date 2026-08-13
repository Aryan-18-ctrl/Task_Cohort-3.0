import React, { useEffect, useState } from 'react'
import ProductCard from './Components/ProductCard'
import Navbar from './Components/Navbar'
import axios from 'axios'
import Cart from './Components/Cart'
import { useContext } from 'react'
import { MyStore } from './Context/MyContext'
const App = () => {
const[product,setProduct]=useState([])
let {cartItems,setCartItems,isCartOpen}=useContext(MyStore)

  let getProductData=async ()=>{
    let response= await axios.get("https://fakestoreapi.com/products")
setProduct(response.data)
  }

useEffect(()=>{
getProductData()

},[])


  return (
    <div className='flex flex-col gap-6 bg-gray-200 min-h-screen' >

      <Navbar />


      {
        isCartOpen?<Cart/> :<div className='min-h-screen bg-gray-200 grid md:grid-cols-4  sm:grid-cols-2 grid-cols-1 gap-5 justify-center p-6'>

  {
    product.map((elem)=>{
let isInCart=cartItems.find((val)=>{
  return val.id===elem.id
})

 return <ProductCard key={elem.id} product={elem} cartItems={cartItems} setCartItems={setCartItems} isInCart={isInCart}/>
    })
  }
     

</div>
      }


    </div>

  )
}

export default App 