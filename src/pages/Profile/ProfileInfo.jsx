import { Alert, CircularProgress, Typography } from "@mui/material";
import UseProfile from "../../hooks/useProfile"

export default function ProfileInfo() {
   const{data,isPending,isError}= UseProfile();
   if(isPending){
    return<CircularProgress/>
   }
   if(isError){
    return<Alert severity="error">Failed to load informations.</Alert>
   }
   console.log(data);
  return (
    <>
    <Typography variant="h6" sx={{fontWeight:600}}>fullName: {data.fullName}</Typography>
    <Typography variant="h6" sx={{fontWeight:600}}>Email: {data.email}</Typography>
    <Typography variant="h6" sx={{fontWeight:600}}>phoneNumber: {data.phoneNumber}</Typography>
    
    
    </>
  )
}
