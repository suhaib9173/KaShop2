import { yupResolver } from "@hookform/resolvers/yup";
import { Alert, Box, Button, Container, Divider, TextField, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import { registerSchema } from "../../validations/authSchema";
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router";
import { Link as MuiLink } from '@mui/material'
import { Link as RouterLink } from 'react-router'
import AuthSplit from "../../components/Auth/AuthSplit/AuthSplit";

export default function Register() {
    const navigate=useNavigate();
    const [success,setSuccess]=useState(false);
    const[serverError,setServerError]=useState(null);
   const{register,handleSubmit,formState:{errors,isSubmitting}} =useForm({
resolver:yupResolver(registerSchema),mode:'onBlur'
    });
    const OnSubmit=async(data)=>{
        try{
            const response=await axios.post(`https://knowledgeshop.runasp.net/api/auth/Account/Register`,data);
setSuccess(true);
navigate('/login');
        }catch(err){
            setServerError(err.response?.data?.message||"Registration Failed.");
        }

    }
  return (
    <>
  

<AuthSplit 
brandTitle={"Join Shoply today."} brandDescription={"Create your free Shoply account for faster checkout, real-time delivery updates, and saved wishlists."}
>
<Typography variant="h4" component={'h1'} sx={{fontWeight:700,mb:3}}>Create an account</Typography>
<Typography variant="body2" sx={{mt:1,color:'text.secondary'}}>Start shopping in under a minute. </Typography>
{serverError?<Alert severity="error">{serverError}</Alert>:null}
<Box component={'form'} onSubmit={handleSubmit(OnSubmit)}>
<TextField label={'UserName'} autoComplete="userName" {...register('userName')} error={errors.userName} helperText={errors.userName?.message} margin="normal" fullWidth></TextField>
<TextField label={'FullName'} {...register('fullName')} autoComplete="fullName" error={errors.fullName} helperText={errors.fullName?.message} margin="normal" fullWidth></TextField>
<TextField label={'Email'} type="email" {...register('email')} autoComplete="email" error={errors.email} helperText={errors.email?.message} margin="normal" fullWidth></TextField>
<TextField label={'PhoneNumber'} {...register('phoneNumber')} autoComplete="tel" error={errors.phoneNumber} helperText={errors.phoneNumber?.message} margin="normal" fullWidth></TextField>
<TextField label={'Password'} type="password" {...register('password')} autoComplete="new-password" error={errors.password} helperText={errors.password?.message} margin="normal" fullWidth></TextField>
<Button sx={{mt:3 ,borderRadius:3}} type="submit" variant="contained" fullWidth disabled={isSubmitting}>{isSubmitting?"Loading...":"Create Account"}</Button>
</Box>
<Divider sx={{mt:3,mb:3}}/>
<Typography sx={{color:'text.secondary',textAlign:'center'}}>Already have an account?{' '}
    <MuiLink component={RouterLink} to={'/login'} underline="hover" sx={{fontWeight:600}}>
        Sign in
    </MuiLink>
</Typography>

</AuthSplit>


  
    
    </>
  )
}
