import React, { useContext } from "react";
import { FaShoppingCart, FaEdit, FaTrash } from "react-icons/fa";
import { MyContext } from "../Context/RecipeContext";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

const RecipeCards = () => {
  const { recipe, setRecipe, setEdit, setCartItems,cartItems,qtyInc ,qtyDec} = useContext(MyContext);
  let navigate = useNavigate();

  // delete
  function handleDelete(id) {
    let remainData = recipe.filter((elem) => elem.id != id);

    setRecipe(remainData);

    localStorage.setItem(
      "recipeData",
      JSON.stringify(remainData)
    );

    toast.error("Recipe deleted!");
  }


  // edit
  function handleEdit(id) {
    let cardToEdit = recipe.find((elem) => {
      return elem.id === id;
    });

    setEdit(cardToEdit);
    navigate("/");
  }


  function addToCart(elem) {
    setCartItems((prev) => [...prev,{...elem,quantity:1}]);
    toast.success("Added to cart 🛒");
  }







  return (
    <>
      {
        recipe.length === 0 ? (
          <div className="min-h-screen flex items-center justify-center">
            <h1 className="text-3xl font-bold text-gray-500">
              No Recipe Found 🍽️
            </h1>
          </div>
        ) : (

          <div className="min-h-screen bg-gray-100 p-6">

            <div className="p-4 w-full mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">


    {  recipe.map((elem, index) => {

    const isInCart =  cartItems.find((val)=>{
                 return  val.id===elem.id
                
               })
          
          

           return  <div
                  key={index}
                  className="bg-white rounded-2xl shadow-md border border-orange-100 hover:shadow-xl transition duration-300 overflow-hidden flex flex-col min-h-[480px]"
                >


                  {/* Image */}
                  <img
                    src={elem.image}
                    alt={elem.recipename}
                    className="w-full h-50 object-cover"
                  />



                  {/* Content */}
                  <div className="p-4 flex flex-col flex-1">


                    {/* Recipe Name */}
                    <h2 className="text-xl font-bold text-gray-800 truncate">
                      {elem.recipename}
                    </h2>



                    {/* Chef */}
                    <p className="text-sm text-gray-500 mt-1">
                      👨‍🍳 <span className="font-semibold">Chef:</span>{" "}
                      {elem.chefname}
                    </p>



                    {/* Badges */}
                    <div className="flex gap-2 mt-3 flex-wrap">

                      <span className="px-3 py-1 text-xs rounded-full bg-orange-100 text-orange-600 font-medium capitalize">
                        {elem.category}
                      </span>


                      <span className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-600 font-medium capitalize">
                        {elem.type}
                      </span>

                    </div>



                    {/* Price  */}
                    <p className="text-md font-bold text-green-600 mt-3">
                       ₹{elem.price}
                    </p>



                    {/* Ingredients */}
                    <div className="mt-2">

                      <h3 className="text-sm font-semibold text-gray-700">
                        Ingredients
                      </h3>


                      <p className="text-sm text-gray-600 line-clamp-2 mt-1 whitespace-wrap">
                        {(elem.ingredients).replaceAll(" ", " ,")}
                      </p>

                    </div>



                    {/* Footer */}
                    <div className="flex justify-between items-center mt-auto pt-5">


          {
  isInCart? (
    <div className="flex items-center border border-orange-400 rounded-lg overflow-hidden">

      <button
      onClick={()=>{
        qtyDec(elem.id)
      }}
        className="px-3 py-2 bg-orange-500 text-white hover:bg-orange-600 transition"
      >
        -
      </button>

      <span className="px-4 py-2 font-semibold text-gray-800 bg-white">
    {isInCart.quantity}
      </span>

      <button 
      onClick={()=>{
      qtyInc(elem.id)
      }}
        className="px-3 py-2 bg-orange-500 text-white hover:bg-orange-600 transition"
      >
        +
      </button>

    </div>
  ) : (
    <button
      onClick={() => addToCart(elem)}
      className="flex cursor-pointer items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white text-sm px-4 py-2 rounded-lg transition"
    >
      <FaShoppingCart />
      Add
    </button>
  )
}     



                      <div className="flex gap-2">


                        <button
                          onClick={() => {
                            handleEdit(elem.id);
                          }}
                          className="w-9 h-9 cursor-pointer rounded-full bg-blue-100 text-blue-600 hover:bg-blue-600 hover:text-white transition"
                        >

                          <FaEdit className="mx-auto" size={14} />

                        </button>



                        <button
                          onClick={() => {
                            handleDelete(elem.id);
                          }}
                          className="w-9 h-9 cursor-pointer rounded-full bg-red-100 text-red-600 hover:bg-red-600 hover:text-white transition"
                        >

                          <FaTrash className="mx-auto" size={14} />

                        </button>


                      </div>


                    </div>


                  </div>


                </div>

    })}


            </div>

          </div>

        )
      }
    </>
  );
};

export default RecipeCards;