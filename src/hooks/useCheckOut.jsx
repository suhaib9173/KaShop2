import { useMutation, useQueryClient } from "@tanstack/react-query";
import authaxiosInstance from "../api/authaxiosInstance"

export default function useCheckOut() {
    const queryClient = useQueryClient();
  const checkOut=async(paymentMethod)=>{
    const response=await authaxiosInstance.post(`/Checkouts`,{
        "PaymentMethod":paymentMethod
    });
    return response.data;
  }
  return useMutation({
    mutationFn:checkOut,onSuccess:()=>{
queryClient.invalidateQueries({
    queryKey:['cart']
});
    }
  });
}
