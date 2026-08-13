import React from 'react'
import { useState,useEffect } from 'react'
import UserCard from '../Components/Usercard'
import { axiosInstance } from '../Config/axiosInstance'
const UsersPage = () => {

  const[users,setUsers]=useState([])
  const[isLoading,setIsLoading]=useState(true)
  async function getUsersData(){

    try{
      let res=await axiosInstance.get("/users")
      
setUsers(res.data)
setIsLoading(false)
    }
catch(error){
  console.log("error in user api",error)
}
  }
  console.log(users)

useEffect(()=>{
    getUsersData()

},[])

if(isLoading){
  return <div className='h-screen flex justify-center items-center text-5xl'>
    <h1>Loadig users...</h1>
  </div>
}
  return (
    <div className='grid lg:grid-cols-4 sm:grid-cols-3   gap-5'>
      {
      users.map((elem)=>{
        return <UserCard user={elem} key={elem.id}/>
      })
      }


    </div>
  )
}

export default UsersPage