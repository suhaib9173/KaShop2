import { Alert, Box, Button, Chip, CircularProgress, Typography } from "@mui/material";
import UseProfile from "../../hooks/useProfile"


export default function ProfileOrders() {

    const{data,isPending,isError}=UseProfile();
     if(isPending){
        return<CircularProgress/>
       }
       if(isError){
        return<Alert severity="error">Failed to load informations.</Alert>
       }
       console.log(data.orders);
      
  return (
    <>
     <Typography variant="h4" sx={{mb:1}}>My Orders</Typography>
     <Box sx={{display:'grid',alignItems:'center',justifyItems:'center',gap:2,gridTemplateColumns:{
        xs:'1fr',md:'repeat(5 ,1fr)'
     }}}>
   <Typography sx={{fontWeight:700}}>Order ID</Typography>
   <Typography sx={{fontWeight:700}}>Amount </Typography>
   <Typography sx={{fontWeight:700}}>Payment </Typography>
   <Typography sx={{fontWeight:700}}>Status </Typography>
   <Typography sx={{fontWeight:700}}>Action </Typography>
   
        {
            data.orders.map((order)=>{
                return <>
              <Typography sx={{fontWeight:600}} >{order.id}</Typography>
   <Typography sx={{fontWeight:600}}>${order.amountPaid} </Typography>
   <Chip label={order.paymentStatus||'Unknown'} color={order.paymentStatus==='unpaid'?"error":"default"}/>
   <Chip label={order.status||'UnKnown'} color={order.status==='Pending'?"warning":"success"}/>
  
   <Button>View Details </Button>
                </>
            })
        }

     </Box>
    </>
  )
}
