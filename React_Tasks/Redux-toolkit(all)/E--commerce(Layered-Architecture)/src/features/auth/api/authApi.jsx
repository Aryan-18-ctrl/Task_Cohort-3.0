// import { axiosUInstance } from "../../../config/axios"

// export let loginUserApi= async (credentials)=>{
// try{
    
//     let response=await axiosUInstance.post("/auth/login",credentials)
//     return response.data
// }
// catch(error){
    
//  console.log("error in login api ",error)

// }

// }



// export let  hydrateUser=async ()=>{
//     let token =localStorage.getItem("accessToken")
//        if (!token) {
//       return null;
//     }
// try{
    
//     let res=await axiosUInstance.get("/auth/me",{
//         headers: {
//     'Authorization': `Bearer ${token}`
//   }
//     })
//     return res.data;
// }
// catch(error){
//     console.log("error in login api",error)
// }
// }