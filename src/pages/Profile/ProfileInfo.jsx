import { Alert, CircularProgress, Typography } from "@mui/material";
import UseProfile from "../../hooks/useProfile"
import { useTranslation } from "react-i18next";

export default function ProfileInfo() {
    const { t } = useTranslation();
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
    <Typography variant="h6" sx={{fontWeight:600}}>  {t('profile.full name')} : {data.fullName}</Typography>
    <Typography variant="h6" sx={{fontWeight:600}}>{t('profile.email')} : {data.email}</Typography>
    <Typography variant="h6" sx={{fontWeight:600}}>{t('profile.phone number')} : {data.phoneNumber}</Typography>
    
    
    </>
  )
}
