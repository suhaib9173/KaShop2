import { Alert, Button, Paper, Rating, TextField, Typography } from "@mui/material";
import UseAddReview from "../../hooks/useAddReview";
import { useState } from "react";
import { toast } from "react-toastify";

export default function AddReview({productId}) {
    const [rating,setRating]=useState(0);
    const[comment,setComment]=useState("");
    const{mutate:addReview,isPending:addReviewPending}=UseAddReview(productId);
   const handleAddReview=()=>{
    addReview({rating,comment},{
        onSuccess:()=>{
            toast.success('Added Review Successfully');
            setRating(0);
            setComment("");
        },
            onError:(err)=>{
                  toast.error(err.response.data.message||'Error to add reviews.');
            
        }
    });
   }
  return (
   <>
    <Paper sx={{p:3,mb:3}}>
<Typography variant='h4'>Add Review</Typography>
<Rating value={rating} onChange={(e,value)=>setRating(value)} />
 <TextField
 value={comment}
 onChange={(e)=>setComment(e.target.value)}
        fullWidth
        multiline
        rows={3}
        placeholder="تعليقك"
      
        sx={{ "& .MuiOutlinedInput-root": { borderRadius: "10px" } }}
      />
      <Button variant="contained" disabled={addReviewPending} onClick={handleAddReview} sx={{mt:2}}> Submit</Button>
      </Paper>
   </>
  )
}
