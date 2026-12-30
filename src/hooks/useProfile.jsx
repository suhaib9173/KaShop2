import { useQuery } from "@tanstack/react-query";
import authaxiosInstance from "../api/authaxiosInstance"

export default function UseProfile() {
 const getProfile=async()=>{
    const response=await authaxiosInstance.get(`/Profile`);
    return response.data;
 }
 return useQuery({
    queryKey:['profile'],
    queryFn:getProfile,staleTime:1000*60*5
 });
}
