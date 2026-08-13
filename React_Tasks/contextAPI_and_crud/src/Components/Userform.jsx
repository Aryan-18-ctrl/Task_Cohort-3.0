 
import { useForm } from "react-hook-form";
import { nanoid } from "nanoid";

import { MyContext } from "../Context/MyContext";
import { useContext } from "react";
const Userform = () => {
  
let {updateCard,setIsCradComp,user,setUser,setUpdateCard}=useContext(MyContext)

 const {
    register,
    handleSubmit,
    reset,
    formState:{errors}
 }=useForm({
    mode:"onChange",
    defaultValues:updateCard
 })

 


 
function formData(data){


    if(updateCard!=null){
      let udata= user.map((elem)=>{
           return   elem.id===updateCard.id ?  { ...data, id: updateCard.id } : elem
        })
           let dataValue=udata;
    setUser(dataValue)

localStorage.setItem("userData",JSON.stringify(dataValue))
    setIsCradComp(true);
  setUpdateCard(null)

    }
    
 else {
  let dataValue = [...user, { ...data, id: nanoid() }];

  // console.log("Old User:", user);
  // console.log("New User:", dataValue);

  setUser(dataValue);

  localStorage.setItem("userData", JSON.stringify(dataValue));

  setIsCradComp(true);
  reset();
}

      
}

  return (
    <div className="max-w-[400px] w-full mx-auto rounded-2xl bg-white p-8 shadow-xl">
      <h2 className="mb-6 text-3xl font-bold text-center text-gray-800">
        Add User
      </h2>

      <form onSubmit={handleSubmit(formData)}  className="space-y-5">
        {/* Name */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Full Name
          </label>

          <input
        
        {...register("name",{
            required:"name is required"
        })}
          name="name"
            type="text"
            placeholder="Enter your name"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
                {errors.name && <p className="text-red-500">{errors.name.message}</p>}

        </div>

        {/* Email */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Email Address
          </label>

          <input
        {...register("email",{
            required:"emial is required",
            pattern:{
      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
            message: "invalid email address"            }

        })}
          name="email"
            type="email"
            placeholder="Enter your email"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
                {errors.email && <p className="text-red-500">{errors.email.message}</p>}

        </div>

        {/* Image URL */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Image URL
          </label>

          <input
                {...register("image",{
            required:"image is required"
        })}
          name="image"
            type="text"
            placeholder="Paste image URL"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
                {errors.image && <p className="text-red-500" >{errors.image.message}</p>}

        </div>

        {/* Button */}
        <button
      
          type="submit"
          className="w-full rounded-lg bg-blue-600 py-3 text-lg font-semibold text-white transition hover:bg-blue-700"
        >
          Add User
        </button>
      </form>
    </div>
  );
};

export default Userform;