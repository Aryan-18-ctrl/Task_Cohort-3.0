import { getCategoryListApi } from "../api/productApi";
import { useState,useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { getProductDataApi } from "../api/productApi";
import { getProductByCategoryApi } from "../api/productApi";
export let useProductHook=()=>{

    const[filterInput,setFilterInput]=useState(null)
let [debounceSearch,setDebounceSearch]=useState(null)


const [category, setCategory] = useState("")

const[page,setPage]=useState(0);

let limit=10;
    const{data,isPending,error}=useQuery({
        queryKey:["products",debounceSearch,page],
        queryFn:()=>getProductDataApi(debounceSearch,limit,page),
        // staleTime:20000
    })




    useEffect(()=>{
     let timeout= 
       setTimeout(()=>{
setDebounceSearch(filterInput)

        },1000);
    return ()=>clearTimeout(timeout)
    },[filterInput])


let catList=useQuery({
    queryKey:["categorylist"],
    queryFn:getCategoryListApi
})


let productCategory=useQuery({
    queryKey:["category",category],
    queryFn:()=>getProductByCategoryApi(category)
})



    return {
        data,
        setFilterInput,
        filterInput,
        isPending,
        error,
        catList,
        productCategory,
        setCategory ,
        category,
        page,
        setPage

    }


}