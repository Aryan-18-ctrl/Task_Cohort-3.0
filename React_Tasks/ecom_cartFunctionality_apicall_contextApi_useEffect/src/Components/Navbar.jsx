import { useContext } from "react";
import { FaShoppingCart, FaSearch } from "react-icons/fa";
import { MyStore } from "../Context/MyContext";

const Navbar = () => {
let {setIsCartOpen }=useContext(MyStore)

  return (
    <nav className="bg-white shadow-md px-8 py-4 flex items-center justify-between">
      
      {/* Logo */}
      <h1 className="text-2xl font-bold text-blue-600 cursor-pointer">
        ShopEasy
      </h1>

      {/* Navigation Links */}
      <ul className="flex items-center gap-8 text-gray-700 font-medium">
        <li onClick={()=>{
            setIsCartOpen(false)

        }}className="cursor-pointer hover:text-blue-600 transition">
          Products
        </li>

        <li onClick={()=>{
            setIsCartOpen(true)

        }} className="flex items-center gap-2 cursor-pointer hover:text-blue-600 transition">
          <FaShoppingCart />
          Cart
        </li>
      </ul>

      {/* Search Bar */}
      <div className="relative w-72">
        <input
          type="text"
          placeholder="Search products..."
          className="w-full border border-gray-300 rounded-full py-2 pl-4 pr-10 outline-none focus:border-blue-500"
        />
        <FaSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" />
      </div>

    </nav>
  );
};

export default Navbar;