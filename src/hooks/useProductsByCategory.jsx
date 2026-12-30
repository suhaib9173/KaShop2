import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../api/axiosInstance"


export default function useProductsByCategory(id) {
  const getProductsByCategory=async()=>{
const response=await axiosInstance.get(`/Products/category/${id}`);
return response.data.response;
  }
  return useQuery({
    queryKey:['productsByCategory',id],
    queryFn:getProductsByCategory,
    staleTime:1000*60*5
  });
}
