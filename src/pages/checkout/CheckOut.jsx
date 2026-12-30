import { Alert, Box, Button, CircularProgress, Divider, FormControl, FormControlLabel, FormLabel, Paper, Radio, RadioGroup, Typography } from "@mui/material";
import useCart from "../../hooks/UseCart";
import { useState } from "react";
import useCheckOut from "../../hooks/useCheckOut";
import { toast } from "react-toastify";


export default function CheckOut() {
    const{data,isPending,isError}=useCart();
    const[paymentMethod,setPaymentMethod]=useState('Visa');
    const{mutate:checkout,isPending:checkoutpending}=useCheckOut();
    const handleCheckOut=()=>{
      checkout(paymentMethod,{
        onSuccess:(data)=>{
          if(paymentMethod=='Visa'){
            window.location.href=data.url;
return;
          }
toast.success('Paid successfully');
        },onError:()=>{
          toast.error("Error to paid...");
        }
        
      })
    }
    
    if(isPending){
        return <CircularProgress/>
    }
    if(isError){
        return <Alert severity="error">Failed To Load Cart Items.</Alert>
    }
   

   
  return (
   <>
    <Box sx={{p:3,display:'grid',gap:3,gridTemplateColumns:{
        xs:'1fr',
        md:'2fr 1fr'
    }}}>
   <Paper sx={{p:3}}>
{data.items.map((item)=>{
    return <>
    <Typography sx={{fontWeight:600}}>{item.productName} * {item.count}</Typography>
    <Typography sx={{fontWeight:400,color:'primary'}}>${item.price}</Typography>
    <Divider sx={{mb:2,mt:2}}/>
    </>
})}
   </Paper>
   <Paper sx={{p:3}}>
<FormControl component="fieldset">
  <FormLabel component="legend" >
    Payment Method  
  </FormLabel>
  <RadioGroup
   value={paymentMethod}
   onChange={(e)=>setPaymentMethod(e.target.value)}
    defaultValue="Visa"
    name="radio-buttons-group"
  >
    <FormControlLabel value="Visa" control={<Radio />} label="Visa" />
    <FormControlLabel value="Cash" control={<Radio />} label="Cash" />
  
  </RadioGroup>
</FormControl>
<Button variant="contained" disabled={checkoutpending} onClick={handleCheckOut} fullWidth sx={{mb:2}}>Check Out</Button>
   </Paper>
     </Box>
   </>
  )
 
}
