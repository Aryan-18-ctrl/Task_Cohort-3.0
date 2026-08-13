import { FaUtensils, FaShoppingCart, FaMoon } from "react-icons/fa";
import { IoSearch } from "react-icons/io5";
import { NavLink } from "react-router";
import { useNavigate } from "react-router";
import { MyContext } from "../Context/RecipeContext";
import { useContext } from "react";
const Navbar = () => {
  let { cartItems} = useContext(MyContext);

  let navigate=useNavigate()
  return (
    <nav className="bg-white shadow-md border-b border-orange-100">
      <div className="max-w-7xl mx-auto h-20 px-6 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="bg-orange-500 p-2 rounded-full text-white text-xl">
            <FaUtensils />
          </div>

          <h1 className="text-2xl font-bold text-orange-500">
            RecipeBook
          </h1>
        </div>

        {/* Center */}
        <div className=" gap-8 flex ">
          <NavLink to="/"  className="text-lg font-semibold text-orange-500 hover:text-orange-600 cursor-pointer transition">
            Create Recipe
          </NavLink>
            <NavLink to="/recipes" className="text-lg font-semibold text-orange-500 hover:text-orange-600 cursor-pointer transition">
          Recipes
          </NavLink>
              <NavLink to="/cart" className="text-lg font-semibold text-orange-500 hover:text-orange-600 cursor-pointer transition">
          cart
          </NavLink>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4 ">

         

          {/* Theme Button */}
          <button className=" cursor-pointer w-10 h-10 rounded-full bg-orange-100 text-orange-500 hover:bg-orange-500 hover:text-white transition">
            <FaMoon className="mx-auto text-lg" />
          </button>

          {/* Cart */}
          <button onClick={()=>{
            navigate("/cart")
          }}  className="relative cursor-pointer w-10 h-10 rounded-full bg-orange-500 text-white hover:bg-orange-600 transition">
            <FaShoppingCart className="mx-auto text-lg" />

            <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
              {cartItems.length}
            </span>
          </button>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;