import React, { useContext } from 'react'
import Navbar from './Components/Navbar'
import Userform from './Components/Userform'
import UserCard from './Components/Usercard'
import { MyContext } from './Context/MyContext'
const App = () => {

let {isCardComp}=useContext(MyContext)

  return (
    <div className="p-6">
<Navbar />
{
 isCardComp?<div className='flex justify-between items-center min-h-[80vh] flex-wrap mt-10 gap-8'>
<UserCard   />
 
  </div>: <div className='flex justify-center items-center min-h-[80vh] '>
  <Userform />
</div>

}
    </div>
  )
}

export default App