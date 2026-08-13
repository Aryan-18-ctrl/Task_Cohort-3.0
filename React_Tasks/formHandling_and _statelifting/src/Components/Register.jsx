import Card from './Card'

const Register = ({setisLoggedIn ,formData,setFormData,users, setUsers}) => {


    function handleChange(e){
setFormData({...formData,[e.target.name]:e.target.value})

    }


    function handleSubmit(e){
        e.preventDefault();
setUsers([...users,formData])   
setFormData({
    name:"",
    email:"",
    url:"",
    password:""

})


    }

  return (
  <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
            Sign-up
        </h2>

        <form onSubmit={handleSubmit} name="name" className="flex flex-col gap-4">
          <input
          value={formData.name}
          name="name"
          required 
          onChange={handleChange}
            type="text"
            placeholder="Enter Name..."
            className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />

          <input name="email"
          value={formData.email}
                    onChange={handleChange}
          required 

            type="email"
            placeholder="Enter Email..."
            className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />

             <input
          name="url"
          value={formData.url}
                    onChange={handleChange}
          required 

            type="url"
            placeholder="Enter Image url..."
            className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />

          <input
          value={formData.password}
          name="password"
                    onChange={handleChange}
          required 

            type="password"
            placeholder="Enter Password..."
            className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />

          

<p className="text-center text-gray-500 mt-2">
  already have an account?{" "}
  <span onClick={()=>{
    setisLoggedIn(true)
  }} className="text-blue-600 font-semibold cursor-pointer hover:underline">
    Login
  </span>
</p>
          <button
            type="submit"
            className="bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  )
}

export default Register