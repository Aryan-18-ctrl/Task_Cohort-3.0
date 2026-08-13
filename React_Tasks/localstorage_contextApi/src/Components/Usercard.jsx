const UserCard = ({user,setUser,handleUpdate,setToggle}) => {

    function handleDelete(id){
     let filteredCard=   user.filter((elem)=>{
            return elem.id!==id
        })
        setUser(filteredCard)       

        localStorage.setItem("userData",JSON.stringify(filteredCard))
    }

    


  return (

    <div className="flex justify-between flex-wrap items-center gap-5">
    {
        user.map((elem)=>{
            return   <div key={elem.id} className="w-80 rounded-2xl bg-white shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl">
      
      {/* User Image */}
      <img
        src={elem.image} 
        alt="User"
        className="h-56 w-full object-cover"
      />

      {/* User Details */}
      <div className="p-5">
        <h2 className="text-2xl font-bold text-gray-800">
{elem.name}        </h2>

        <p className="mt-2 text-gray-500">
{elem.email}        </p>

        {/* Buttons */}
        <div className="mt-6 flex gap-4">
          <button onClick={()=>{
           handleUpdate(elem.id)

            setToggle(prev=>!prev)
           
        }
          } className="flex-1 rounded-lg cursor-pointer bg-blue-600 py-2 text-white font-medium transition hover:bg-blue-700">
            Update
          </button>

          <button onClick={()=>{
            handleDelete(elem.id)
          }} className="flex-1 rounded-lg cursor-pointer bg-red-500 py-2 text-white font-medium transition hover:bg-red-600">
            Delete
          </button>
        </div>
      </div>
    </div>
        })
    }
    </div>
  
  );
};

export default UserCard;