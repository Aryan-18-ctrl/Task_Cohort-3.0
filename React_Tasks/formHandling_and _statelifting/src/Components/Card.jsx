import React from "react";

const Card = ({elem}) => {
    console.log(elem)
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-5 w-80">
      {/* Profile Image */}
      <div className="flex justify-center">
       <img
         src={elem.url || "https://i.pravatar.cc/150?img=12"}

  alt="Profile"
  className="w-24 h-24 rounded-full border-4 border-blue-500 object-cover"
/>
      </div>

      {/* User Info */}
      <div className="mt-4 text-center">
        <h2 className="text-xl font-bold text-gray-800">{elem.name}</h2>
        <p className="text-gray-500 mt-1">{elem.email}</p>
      </div>

      {/* Delete Button */}
      <button className="w-full mt-6 bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded-lg transition duration-300 cursor-pointer">
        Delete
      </button>
    </div>
  );
};

export default Card;