import React from "react";

const Usercard = ({userdata}) => {
  return (

 <div className="flex md:justify-start justify-center items-center gap-4 flex-wrap">
       {
        userdata.map((elem)=>{
            return <>
                <div className="w-80 bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition">
      {/* Image */}
      <img
        src={elem.image}
        alt="User"
        className="w-full h-52 object-cover"
      />

      {/* Content */}
      <div className="p-5">
        <h2 className="text-2xl font-bold text-gray-800">{elem.name}</h2>
        <p className="text-gray-500 mt-2">{elem.email}</p>

        {/* Buttons */}
        <div className="flex gap-4 mt-6">
          <button className="w-full py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition">
            Update
          </button>

          <button className="w-full py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition">
            Delete
          </button>
        </div>
      </div>
    </div>
            </>
        })
    }
 </div>

  );
};

export default Usercard;