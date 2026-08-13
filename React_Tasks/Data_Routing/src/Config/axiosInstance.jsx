import axios from "axios";

// global instance for api calling

export const axiosInstance=axios.create({
    baseURL:'https://fakestoreapi.com'
})


// interceptor are middlewares

axiosInstance.interceptors.response.use(

(response)=>{

console.log("in interceptors",response)
return response
}
,
(err)=>{
    console.log(err)

}

) 

// axiosInstance.interceptors.request.use(
//     ()=>{

//     },
//        ()=>{

//     }
// )

