import { useMutation, useQueryClient } from "@tanstack/react-query";
import authaxiosInstance from "../api/authaxiosInstance"

export default function UseAddReview(productId) {
    const queryClient = useQueryClient();
 const addReview=async({rating,comment})=>{
    const response=await authaxiosInstance.post(`/Products/${productId}/reviews`,{
        Rating:rating,
        Comment:comment
    });
    return response.data;
 }
 return useMutation({
    mutationFn:addReview,onSuccess:()=>{
queryClient.invalidateQueries({queryKey:['product']});
    }
 });
}
