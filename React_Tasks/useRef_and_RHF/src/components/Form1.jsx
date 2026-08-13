import { useRef } from "react";
const Form1 = () => {

let inpRef=useRef({})
console.log("render...")
function handleSubmit(e){
    e.preventDefault();
    console.log(inpRef.current.prodName.value)
    console.log(inpRef.current.price.value)
        console.log(inpRef.current.category.value)
 console.log(inpRef.current.image.value)



}

  return (
    <div  className='flex flex-col gap-4 bg-gray-50 w-90   p-5 border border-gray-200 shadow-2xl rounded'>
        <form onSubmit={handleSubmit}   className="flex flex-col gap-4 p-4 ">
    <input   ref={(e)=> inpRef.current.prodName=e}  className="border border-gray-500 rounded p-2  " type="text" placeholder='Product name'></input>

    <input  ref={(e)=> inpRef.current.price=e}   className="border border-gray-500 rounded p-2 " type="text" placeholder='Product price'></input>
    <span >Select category : </span>
    <select   
  ref={(e)=> inpRef.current.category=e} 
    className="border border-gray-500 rounded p-2 ">
                <option selected disabled >Select category</option>

        <option value="Men">Men</option>
                <option value="Women">Women</option>
                                <option value="Kids">Kids</option>


    </select>

    <input ref={(e)=> inpRef.current.image=e} name="image"  className="border border-gray-500 rounded p-2 " type="url" placeholder='image'></input>
<button    className='bg-blue-500 text-white p-2 rounded  font-semibold hover:bg-blue-400 transition duration-150 cursor-pointer'>CREATE</button>
</form>


    </div>
  )
}

export default Form1