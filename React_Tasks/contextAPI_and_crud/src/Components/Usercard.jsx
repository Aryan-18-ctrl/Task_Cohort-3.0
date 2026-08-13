
import { MyContext } from "../Context/MyContext";
import { useContext } from "react";

const UserCard = () => {

let {setIsCradComp,user,setUser,setUpdateCard}=useContext(MyContext)

function handleDelete(id){



let filterDelete=user.filter((elem)=>elem.id!=id
)
setUser(filterDelete)
localStorage.setItem("userData",JSON.stringify(filterDelete))

}

// handle update

 

if(user.length===0){
    return <p>No user cards </p>
}

  return (

    <>

      {user.map((elem,idx)=>{
        

  return <div key={idx}className="w-80 rounded-2xl bg-white shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl">
      
      {/* User Image */}
      <img
        src={elem.image}
        alt="User"
        className="h-56 w-full object-cover"
      />

      {/* User Details */}
      <div className="p-5">
        <h2 className="text-2xl font-bold text-gray-800">
    {elem.name}
</h2>

        <p className="mt-2 text-gray-500">
            {elem.email}
       </p>

        {/* Buttons */}
        <div className="mt-6 flex gap-4">
          <button onClick={() =>{
              setUpdateCard(elem)
                setIsCradComp(false)

          }
          } className="flex-1 rounded-lg cursor-pointer bg-blue-600 py-2 text-white font-medium transition hover:bg-blue-700">
            Update
          </button>

          <button onClick={()=>{
            handleDelete(elem.id)
          }}  className="flex-1 rounded-lg cursor-pointer bg-red-500 py-2 text-white font-medium transition hover:bg-red-600">
            Delete
          </button>
        </div>
      </div>
    </div>
        })
    }
    
    </>
  
  );
};

export default UserCard;