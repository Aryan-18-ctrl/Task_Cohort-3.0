import { useState } from "react"
import {useRef} from "react"

function App() {
const [milliseconds,setMilliseconds]=useState(0)
const [seconds,setSeconds]=useState(0)
const[minutes,setMinute]=useState(0)

const intervalRef = useRef(null);
function setTime(){ 

  
clearInterval(intervalRef.current)
 intervalRef.current = setInterval(()=>{


setMilliseconds(prev => {
  let next = prev + 10;

  if (next === 1000) {
    setSeconds(sec => {
      let nextSec = sec + 1;

      if (nextSec === 60) {
        setMinute(min => min + 1);
        return 0; // seconds reset
      }

      return nextSec;
    });

    return 0; // milliseconds reset
  }

  return next;
});




},10)



}



  return (
    <>
    <div className="h-screen bg-gray-700 flex justify-center items-center">
      <div className="bg-gray-800/30 backdrop-blur-2xl w-[400px] min-h-[250px]    ">
        <h1 className="text-white font-bold text-xl  text-center mb-5 pt-3">STOPWATCH</h1>
<div className="py-3">
  <div className="flex gap-4 justify-center items-center">
        <span className="text-xl font-semibold  bg-black text-white p-5 ">{milliseconds}</span>
        <span ref={intervalRef} className="text-xl font-semibold  bg-black text-white p-5 ">{seconds}</span>
        <span className="text-xl font-semibold  bg-black text-white p-5 ">00</span>

  </div>

  <div className="mt-4 flex justify-center items-center gap-4">
      <button  onClick={setTime} className="bg-green-600 px-2 py-1 rounded text-white cursor-pointer">START</button>
      <button className="bg-red-600 px-2 py-1 rounded text-white cursor-pointer">STOP</button>
            <button className="bg-blue-600 px-2 py-1 rounded text-white cursor-pointer">RESET</button>


  </div>

</div>

      </div>


    </div>
    </>
  )
}

export default App
