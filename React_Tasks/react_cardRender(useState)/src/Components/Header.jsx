import React from "react";
import {
  FaShoppingCart,
  FaSearch,
  FaUserCircle,
} from "react-icons/fa";

const Header = () => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="w-full mx-auto  h-20 flex items-center justify-between px-5">

        {/* Logo */}
        <h1 className="text-3xl font-bold text-blue-600 cursor-pointer">
          FusionCart
        </h1>

        {/* Search */}
        <div className="hidden md:flex items-center w-[30%] border rounded-lg overflow-hidden">
          <input
            type="text"
            placeholder="Search for products..."
            className="w-full px-4 py-2 outline-none"
          />
          <button className="bg-blue-600 text-white px-5 py-3 hover:bg-blue-700">
            <FaSearch />
          </button>
        </div>

        {/* Navigation */}
        <nav className="hidden lg:flex gap-8 font-medium  ">
          <a href="#" className="hover:text-blue-600">Home</a>
          <a href="#" className="hover:text-blue-600">Products</a>
          <a href="#" className="hover:text-blue-600">Categories</a>
          <a href="#" className="hover:text-blue-600">About</a>
          <a href="#" className="hover:text-blue-600">Contact</a>
        </nav>

        {/* Right Section */}
        <div className="flex items-center gap-6">

          {/* Cart */}
          <div className="relative cursor-pointer">
            <FaShoppingCart className="text-2xl" />
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              3
            </span>
          </div>

          {/* User */}
          <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            <FaUserCircle className="text-xl" />
            Login
          </button>

        </div>

      </div>
    </header>
  );
};

export default Header;