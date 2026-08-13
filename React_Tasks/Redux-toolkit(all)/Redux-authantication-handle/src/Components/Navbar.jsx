import React from "react";
import { NavLink } from "react-router";
import { ShoppingCart, LogOut, Music } from "lucide-react";
import { useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { loginUser } from "../app/features/authSlice";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
const Navbar = () => {
    let navigate=useNavigate()
    let dispatch=useDispatch()
let {user}=useSelector((store)=>store.auth)
  const userName = user.name;

  return (
    <nav className="sticky top-0 z-50 border-b border-[#352A54] bg-[#120E1B]/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5">
        
        {/* Logo */}
        <NavLink
          to="/main"
          className="flex items-center gap-2 text-xl font-bold text-[#F1EEF9]"
        >
          <Music size={25} className="text-[#2FE6D6]" />
          BeatVerse
        </NavLink>

        {/* Center Links */}
        <div className="absolute left-1/2 flex   -translate-x-1/2 items-center gap-8 md:flex">
          <NavLink
  to="/main"
  end
  className={({ isActive }) =>
    `text-sm font-medium transition ${
      isActive
        ? "text-[#2FE6D6]"
        : "text-[#9A93B5] hover:text-[#F1EEF9]"
    }`
  }
>
Home
</NavLink>

          <NavLink
            to="/main/shop"
            className={({ isActive }) =>
              `text-sm font-medium transition ${
                isActive
                  ? "text-[#2FE6D6]"
                  : "text-[#9A93B5] hover:text-[#F1EEF9]"
              }`
            }
          >
            Shop
          </NavLink>

          <NavLink
            to="/main/cart"
            className={({ isActive }) =>
              `flex items-center gap-2 text-sm font-medium transition ${
                isActive
                  ? "text-[#2FE6D6]"
                  : "text-[#9A93B5] hover:text-[#F1EEF9]"
              }`
            }
          >
            <ShoppingCart size={19} />
            Cart
          </NavLink>
        </div>

        {/* User and Logout */}
        <div className="flex items-center gap-4">
          <span className="hidden text-sm font-semibold text-[#F1EEF9] sm:block">
            {userName}
          </span>

          <button
          onClick={()=>{
             localStorage.removeItem("loggedInUser");
    dispatch(loginUser(null));

        navigate("/");
        toast.success("logged out")
        return 
                   

          }}
            className="flex cursor-pointer items-center gap-2 rounded-xl border border-[#352A54] bg-[#291F45] px-4 py-2.5 text-sm font-semibold text-[#F1EEF9] transition hover:border-[#FF3D8A] hover:text-[#FF3D8A]"
          >
            <LogOut size={18} />
            <span className="hidden sm:block">Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;