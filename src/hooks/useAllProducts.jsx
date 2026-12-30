import { useQuery } from "@tanstack/react-query";

import { useLanguageStore } from "../store/useLanguageStore";
import axiosInstance from "../api/axiosInstance";

export default function UseAllProducts(filters) {
    const language=useLanguageStore((state)=>state.language);
 const getAllProducts=async()=>{
    const response=await axiosInstance.get(`/Products`,{
        params:filters
    });
    return response.data.response;
 }
 return useQuery({
    queryKey:['allProduct',language,filters],
    queryFn:getAllProducts,staleTime:1000*60*5
 });
}
