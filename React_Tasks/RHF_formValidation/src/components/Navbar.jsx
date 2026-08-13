import React from "react";

const Navbar = ({setToggle}) => {
  return (
    <header className="bg-gray-200 fixed top-0 left-0 w-full shadow-md">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <div>
          <img
            className="w-14 h-14 rounded-full object-cover"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXze31Ftkykf-vSbA9d2ajVmcIq96jNK2RW3OQRk8L-Q&s=10"
            alt="Logo"
          />
        </div>

        {/* Nav Links */}
        <div className="flex items-center gap-8">
          <a
            href="#"
            className="text-gray-700 hover:text-blue-600 font-medium transition"
          >
            Home
          </a>

          <a
            href="#"
            className="text-gray-700 hover:text-blue-600 font-medium transition"
          >
            About
          </a>

          <a
            href="#"
            className="text-gray-700 hover:text-blue-600 font-medium transition"
          >
            Contact
          </a>
        </div>

        {/* Button */}
        <button onClick={()=>{
            setToggle((prev)=>!prev)
        }} className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
          Create User
        </button>
      </nav>
    </header>
  );
};

export default Navbar;