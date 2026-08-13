import React, { useContext } from "react";
import { MyContext } from "../Context/RecipeContext";
import { FaTrash, FaShoppingCart } from "react-icons/fa";
import { useNavigate } from "react-router";
import { Outlet } from "react-router";
const Cart = () => {

  let { cartItems, setCartItems,qtyDec,qtyInc } = useContext(MyContext);
let navigate=useNavigate();

  function removeFromCart(id) {
    let updatedCart = cartItems.filter((elem) => elem.id !== id);

    setCartItems(updatedCart);
  }






  return (
    <div className="min-h-screen bg-gray-100 p-6">


      <h1 className="text-3xl font-bold text-orange-600 text-center mb-8">
        <button onClick={()=>{
          navigate("/cart/greet")
        }}> 🛒 Your Cart</button><Outlet/>
      </h1>


      {
        cartItems.length === 0 ? (

          <div className="flex justify-center items-center h-[60vh]">
            <h2 className="text-2xl font-bold text-gray-500">
              Cart is Empty 🛒
            </h2>
          </div>

        ) : (


          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">


            {cartItems.map((elem) => (

              <div
                key={elem.id}
                className="bg-white rounded-2xl shadow-md border border-orange-100 overflow-hidden hover:shadow-xl transition"
              >


                <img
                  src={elem.image}
                  alt={elem.recipename}
                  className="w-full h-44 object-cover"
                />


                <div className="p-4">


                  <h2 className="text-xl font-bold text-gray-800 truncate">
                    {elem.recipename}
                  </h2>


                  <p className="text-sm text-gray-500 mt-1">
                    👨‍🍳 Chef: {elem.chefname}
                  </p>



                  <div className="flex gap-2 mt-3">

                    <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-xs capitalize">
                      {elem.category}
                    </span>


                    <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs capitalize">
                      {elem.type}
                    </span>

                  </div>




                  {/* Price + Quantity */}

                  <div className="flex justify-between items-center mt-4">


                    <div>
                      <p className="text-xl font-bold text-green-600">
                        ₹ {elem.price}
                      </p>

                      <p className="text-xs text-gray-500">
                        ₹{elem.price} × {elem.qty}
                      </p>
                    </div>



                    {/* Quantity */}

                    <div className="flex items-center gap-2">

                      <button
                        onClick={() => qtyInc(elem.id)}
                        className="w-8 h-8 rounded-full bg-gray-200 font-bold hover:bg-gray-300"
                      >
                        +
                      </button>


                      <span className="font-bold text-lg">
                    {elem.quantity}
                      </span>


                      <button
                        onClick={() => qtyDec(elem.id)}
                        className="w-8 h-8 rounded-full bg-orange-500 text-white font-bold hover:bg-orange-600"
                      >
                        -
                      </button>

                    </div>


                  </div>




                  <p className="text-sm text-gray-600 mt-3 line-clamp-2">
{elem.ingredients.replace(/\s+/g, ", ")}
                  </p>




                  <button
                    onClick={() => removeFromCart(elem.id)}
                    className="mt-5 w-full flex justify-center items-center gap-2 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition"
                  >

                    <FaTrash />
                    Remove

                  </button>


                </div>


              </div>


            ))}


          </div>

        )

      }


    </div>
  )
}

export default Cart;