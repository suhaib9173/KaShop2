
import authaxiosInstance from '../api/authaxiosInstance'
import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '../store/useAuthSotre';
import { useLanguageStore } from '../store/useLanguageStore';

export default function useCart() {
    const language=useLanguageStore((state)=>state.language);
     const token=useAuthStore((state)=>state.token);
 const getCart=async()=>{
    const response=await authaxiosInstance.get(`Carts`);
    return response.data;
 }
 return useQuery({
    queryKey:['cart',language],
    queryFn:getCart,
    enabled:!!token,
    staleTime:1000*60*5
 })
}
