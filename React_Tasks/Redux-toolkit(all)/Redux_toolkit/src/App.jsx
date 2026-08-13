import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useSelector } from 'react-redux'
import { decrement, increment,increaseBy5 } from './redux/features/counter/counterSlice';
const App = () => {

  const [input,setInput]=useState(0);
let dispatch=useDispatch();
let count=useSelector((state)=>state.counter.value)

  return (
    <div className='h-screen bg-gray-500 flex justify-center items-center'> 
<div className='max-w-[500px] w-full border bg-black/60 text-white backdrop-blur-8xl p-4 rounded-lg  flex flex-col gap-8  '>
<h1 className='font-bold text-center text-4xl'>Counter</h1>
<div className='flex  items-center justify-around  gap-4'>
  <button onClick={()=>{
    dispatch(increment())
  }} className='bg-blue-400 text-3xl text-bold cursor-pointer   w-[80px] rounded-lg p-3'>+</button>

  <h2 className='text-5xl text-bold text-shadow-amber-50 bg-gray-800 p-4 rounded-4xl'>{count}</h2>

  <button onClick={()=>{
         dispatch(decrement())

    
  }} className='bg-blue-400 text-3xl text-bold  cursor-pointer  w-[80px] rounded-lg p-3'>-</button>



</div>
<div className=' text-center flex gap-4 '>
  <input className='border border-white w-1/2 rounded-lg' value={input} onChange={(e)=>{
    setInput(e.target.value)
  }}  type="number"></input>

    <button onClick={()=>{
         dispatch(increaseBy5(Number(input)))

    
  }} className='bg-blue-400 w-1/2 text-2xl cursor-pointer text-bold  rounded-lg p-3'>Increase by 5</button>
</div>
<p className='text-center text-18px]'>Count is : {count}</p>
</div>

    </div>
  )
}

export default App