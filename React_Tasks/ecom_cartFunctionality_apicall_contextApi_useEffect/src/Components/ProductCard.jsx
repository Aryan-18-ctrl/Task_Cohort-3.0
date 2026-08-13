import { useContext, useState } from "react";
import { FaStar } from "react-icons/fa";
import { MyStore } from "../Context/MyContext";

const ProductCard = ({ product , isInCart}) => {
const [quantity,setQuantity]=useState(1)
 let {setCartItems,cartItems}=useContext(MyStore)
 
function addToCart(){

setCartItems((prev)=>[...prev,{...product , quantity:1}])
 alert("product added to cart")
}


function incrQty(id){

  setCartItems((prev)=>  prev.map((val)=>{

      return  val.id===id ? {...val,quantity:val.quantity+1}:val
    })
  )

    
}

 function decrQty(id){

  let decQt=cartItems.map((elem)=>{

return elem.id===id ?{...elem,quantity:elem.quantity-1}:elem
  })

  setCartItems(decQt)

  }


  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">

      {/* Product Image */}
      <div className="h-60 p-5 flex items-center justify-center bg-gray-100">
        <img
          src={product.image}
          alt={product.title}
          className="h-full object-contain hover:scale-105 transition duration-300"
        />
      </div>

      {/* Product Details */}
      <div className="p-5">

        {/* Category */}
        <span className="inline-block bg-blue-100 text-blue-600 text-xs font-semibold px-3 py-1 rounded-full capitalize">
          {product.category}
        </span>

        {/* Title */}
        <h2 className="mt-3 text-lg font-bold line-clamp-2">
          {product.title}
        </h2>

        {/* Description */}
        <p className="text-gray-500 text-sm mt-2 line-clamp-3">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center justify-between mt-4">

         

          {/* Price */}
          <h3 className="text-xl font-bold text-green-600">
            ${product.price}
          </h3>
        </div>
{
    isInCart?<button className="flex mt-5 items-center gap-4 border border-gray-300 rounded-lg px-4 py-2 bg-white shadow-sm">
  <span onClick={()=>{
    decrQty(product.id)
  }} className="w-8 h-8 flex items-center justify-center rounded-md cursor-pointer hover:bg-gray-100 transition text-lg font-bold">
    -
  </span>
  <span>{isInCart.quantity}</span>

  <span  onClick={()=>{
    incrQty(product.id)
  }} className="w-8 h-8 flex items-center justify-center rounded-md cursor-pointer hover:bg-gray-100 transition text-lg font-bold">
    +
  </span>
</button> :<button onClick={addToCart} className=" cursor-pointer w-full mt-5 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
          Add to Cart
        </button>
}
       
      </div>
    </div>
  );
};

export default ProductCard;