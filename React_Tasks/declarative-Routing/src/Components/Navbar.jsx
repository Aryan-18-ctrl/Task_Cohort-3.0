import React from "react";
import { Navigate, NavLink } from "react-router";
import { ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router";
const Navbar = () => {
    let navigate=useNavigate()
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b">
      <nav className="max-w-7xl mx-auto h-20 px-6 flex items-center justify-between">

          {/* Center Logo */}
        <NavLink
          to="/"
          className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2"
        >
          <ShoppingBag className="text-cyan-500" size={30} />
          <span className="text-2xl font-bold tracking-wide">
            ShopVerse
          </span>
        </NavLink>

        
        {/* Left Menu */}
        <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <li>
            <NavLink
              to="/home"
              className={({ isActive }) =>
                isActive
                  ? "text-cyan-500"
                  : "hover:text-cyan-500 transition"
              }
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive
                  ? "text-cyan-500"
                  : "hover:text-cyan-500 transition"
              }
            >
              About
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive
                  ? "text-cyan-500"
                  : "hover:text-cyan-500 transition"
              }
            >
              Contact
            </NavLink>
          </li>
        </ul>

  

        {/* Right Button */}
        <button
          onClick={()=>{
            localStorage.removeItem("isLoggedIn");
                    localStorage.removeItem("currentUser"); // optional

navigate("/");
          }}
          className="bg-cyan-500 cursor-pointer hover:bg-cyan-600 text-white px-6 py-2.5 rounded-full font-medium transition"
        >
          logout
        </button>
        
      </nav>
    </header>
  );
};

export default Navbar;