
import { nanoid } from "nanoid";

const Userform = ({formData,setFormData,user,setUser,setToggle}) => {

function handleChange(e){
    setFormData({...formData,[e.target.name]:e.target.value})
}


function handleSubmit(e){
    e.preventDefault();
if(formData.id){
      const updatedUsers = user.map((u) =>
      u.id === formData.id ? formData : u
    );

    setUser(updatedUsers);
    localStorage.setItem("userData", JSON.stringify(updatedUsers));

}
else{
const updatedUsers = [...user, {...formData,id:nanoid()}];

setUser(updatedUsers);  

localStorage.setItem("userData",JSON.stringify(updatedUsers))
}


  setFormData({
        name:"",
        email:"",
        image:""
    })
 setToggle(true)

}
  return (
    <div className="max-w-[400px] w-full mx-auto rounded-2xl bg-white p-8 shadow-xl">
      <h2 className="mb-6 text-3xl font-bold text-center text-gray-800">
        Add User
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Name */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Full Name
          </label>

          <input
          value={formData.name}
          onChange={handleChange}
          name="name"
            type="text"
            placeholder="Enter your name"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </div>

        {/* Email */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Email Address
          </label>

          <input
          value={formData.email}
         onChange={handleChange}

          name="email"
            type="email"
            placeholder="Enter your email"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </div>

        {/* Image URL */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Image URL
          </label>

          <input
                    onChange={handleChange}
value={formData.image}
          name="image"
            type="text"
            placeholder="Paste image URL"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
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