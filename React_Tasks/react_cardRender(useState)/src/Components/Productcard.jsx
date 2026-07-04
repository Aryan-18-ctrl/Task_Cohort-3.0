import React from 'react'

const Productcard = ({products,handleDelete}) => {
  return ( 
    <div className='card-container flex md:justify-between flex-wrap gap-3 justify-center mt-5'>
{
    products.map((elem)=>{


        return <>
        
        <div className='card w-[350px]  h-[500px] bg-gray-50 p-5 rounded-lg shadow shadow-gray-600 flex flex-col gap-3 mt-4 '>
        <div className='w-full rounded-lg  overflow-hidden h-[70%] '>
            <img className="object-fill w-full h-full" img src={elem.image} alt="card-img"></img>
        </div>
       <div className='mt-4 flex flex-col gap-2'>
         <h3 className='text-lg font-semibold'>{elem.title.substring(0,20)}</h3>
        <p className='text-[18px]'>{elem.description.slice(0,20)}...</p>
<div className='flex justify-between items-center gap-1 '>
            <p className='text-[18px]'>Price: <span className='text-green-600'>{elem.price} Rs</span></p>

    <button onClick={()=>{
        handleDelete(elem.id)
    }} className='bg-red-400 text-white px-4 py-1 rounded-lg cursor-pointer'>Delete</button>
</div>
       </div>
        </div>
        </>

    })
}





    </div>
  )
}

export default Productcard