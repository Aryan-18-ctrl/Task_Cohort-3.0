import axios from "axios";

export let axiosUInstance=axios.create({
    baseURL:"https://dummyjson.com",
    withCredentials:true,
})