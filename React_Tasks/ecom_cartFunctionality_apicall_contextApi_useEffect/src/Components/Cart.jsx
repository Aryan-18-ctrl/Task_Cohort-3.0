import { useContext } from "react";
import { FaTrash, FaPlus, FaMinus } from "react-icons/fa";
import { MyStore } from "../Context/MyContext";

const Cart = () => {

let {cartItems,setCartItems,}=useContext(MyStore)

  const total = cartItems.reduce((accum, elem) => {
    return accum + elem.price;
  }, 0);


  function handlecartDelete(id){

  let filterCrt=  cartItems.filter((elem)=>{
        return elem.id!==id
    })

    setCartItems(filterCrt)

  }
 
  return (
    <div className="flex justify-between items-start gap-8 p-6 sm:flex-col ">
 {cartItems.length===0? <div className="w-full bg-gray-300 h-[80vh] flex justify-center items-center "> 
  <h1 className="text-3xl">Cart is empty</h1></div> :     <div className="w-[100%]">
      <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>

      {cartItems.map((elem) => (
 <div
          key={elem.id}
          className="bg-white  rounded-lg shadow-md p-5 flex items-center justify-between mb-5 w-full gap-4"
        >
          {/* Product */}
          <div className="flex items-center gap-5">
            <img
              src={elem.image}
              alt={elem.title}
              className="w-24 h-24 object-contain border rounded-md"
            />

            <div>
              <h2 className="text-lg font-semibold">
                {elem.title.slice(0, 25)}...
              </h2>

              <p className="text-gray-500 text-sm capitalize">
                {elem.category}
              </p>

              <p className="text-xl font-bold text-green-600 mt-2">
                ${elem.price}
              </p>
            </div>
          </div>

          {/* Quantity + Delete */}
          <div className="flex items-center gap-6">
            {/* Quantity Controls */}
            <div className="flex items-center border rounded-lg overflow-hidden">
              <button className="px-3 py-2 bg-gray-100 hover:bg-gray-200 transition">
                <FaMinus size={12} />
              </button>

              <span className="px-5 font-semibold">{elem.quantity}</span>

              <button className="px-3 py-2 bg-gray-100 hover:bg-gray-200 transition">
                <FaPlus size={12} />
              </button>
            </div>

            {/* Remove Button */}
            <button onClick={()=>{
                handlecartDelete(elem.id)
            }} className="text-red-500 hover:text-red-700 text-xl transition">
              <FaTrash />
            </button>
          </div>
        </div>
      ))}

     
    </div>

    }

    
     {/* Total */}
<div className="w-[40%] sm:w-full">
          <div className="mt-8 bg-white shadow-md rounded-lg p-5 flex justify-between items-center ">
        <h2 className="text-2xl font-semibold">Total</h2>

        <p className="text-2xl font-bold text-green-600">
          ${total.toFixed(2)}
        </p>
      </div>

      {/* Checkout Button */}
      <button className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 rounded-lg transition">
        Proceed to Checkout
      </button>
    </div>
</div>


  );
};

export default Cart;