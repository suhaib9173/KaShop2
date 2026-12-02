import { Paper, Rating, Typography } from "@mui/material";


export default function ReviewItem({review}) {
  return (
  <Paper sx={{p:2,mb:2}}>
<Typography variant="h6">{review.userName}</Typography>
<Rating value={review.rating} readOnly/>
<Typography variant="body2">{review.comment}</Typography>
<Typography variant="body2">{ new Date(review.createdAt).toLocaleDateString()}</Typography>


  </Paper>
  )
}
