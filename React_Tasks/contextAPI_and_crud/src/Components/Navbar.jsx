import { useContext } from "react";
import { MyContext } from "../Context/MyContext";


const Navbar = () => {
  
let {setIsCradComp}=useContext(MyContext)
console.log(useContext)

  return (
    <nav className="w-full  bg-white shadow-md px-8 py-4">
      <div className="max-w-7xl mx-auto flex items-center">

        {/* Logo */}
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-blue-600 tracking-wide">
            LOGO
          </h1>
        </div>

        {/* Nav Links */}
        <ul className="flex-1 flex justify-center items-center gap-8 text-gray-700 font-medium">
          <li className="cursor-pointer hover:text-blue-600 transition">
            Home
          </li>
          <li className="cursor-pointer hover:text-blue-600 transition">
            About
          </li>
          <li onClick={()=>{
            setIsCradComp(true)
          }} className="cursor-pointer hover:text-blue-600 transition">
            Usercard
          </li>
        </ul>

        {/* Button */}
        <div className="flex-1 flex justify-end">
          <button onClick={()=>{
            setIsCradComp(false)
          }} className= " cursor-pointer bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition font-medium">
            Create User
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;