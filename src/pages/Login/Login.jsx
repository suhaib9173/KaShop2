import { yupResolver } from "@hookform/resolvers/yup";
import { Alert, Box, Button, Divider, TextField, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { loginSchema } from "../../validations/authSchema";
import axios from "axios";
import { useState } from "react";
import { Link as MuiLink } from '@mui/material'
import { Link as RouterLink } from 'react-router'

import { Slide, toast } from "react-toastify";
import AuthSplit from "../../components/Auth/AuthSplit/AuthSplit";
import { useAuthStore } from "../../store/useAuthSotre";


export default function Login() {
const login=useAuthStore((state)=>state.login);
    const navigate=useNavigate();
    const[serverError,setServerError]=useState(null);
    const[success,setSuccess]=useState(false);
    const{register,handleSubmit,formState:{errors,isSubmitting}}=useForm({
resolver:yupResolver(loginSchema),mode:'onBlur'
    });
    const Onsubmit=async(data)=>{
        try{
            const response=await axios.post(`https://knowledgeshop.runasp.net/api/auth/Account/Login`,data);
            setSuccess(true);
login(response.data.accessToken);
            toast.success('Login Successfully!', {
position: "top-right",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "colored",
transition:Slide,

});
            navigate('/');
        }catch(err){
            setServerError(err.response?.data?.message || 'Login Invalid');
        }

    }
  return (
  <>


    <AuthSplit  brandTitle="Everyday essentials, thoughtfully curated."  brandDescription={"Sign in to track orders, save your favorite gear, and check out in seconds."}>
        
<Typography variant="h4" component={'h1'} sx={{fontWeight:700,textAlign:'center'}}>Login</Typography>
{serverError?<Alert severity="error">{serverError}</Alert>:null}
<Box component={'form'} onSubmit={handleSubmit(Onsubmit)}>
    <Typography sx={{textAlign:'center',color:'text.secondary',mb:3,mt:1}}>Welcome back! Sign in to continue.</Typography>
<TextField    label={'Email'} autoComplete="email" type="email" fullWidth margin="normal"{...register('email')} error={errors.email} helperText={errors.email?.message}></TextField>
<TextField label={'Password'} type="password" autoComplete="current-password" fullWidth margin="normal"{...register('password')} error={errors.password} helperText={errors.password?.message}></TextField>
<Box sx={{mt:1,display:'flex',justifySelf:'flex-end'}}>
    <MuiLink to={'/forgetPassword'} component={RouterLink} underline="hover" sx={{fontWeight:600}}>ForgetPassword?</MuiLink>
</Box>
<Button variant="contained" fullWidth type="submit" disabled={isSubmitting}  sx={{mt:3}}>{isSubmitting?"Loading...":"Login"}</Button>
<Divider  sx={{mt:3,mb:3}} />
<Typography variant="body2" sx={{textAlign:'center',mt:2,color:'text.secondary'}}>Don't have an account?{' '}
  <MuiLink component={RouterLink} to={'/register'} underline="hover" sx={{fontWeight:600}} >
Register
  </MuiLink>
</Typography>
</Box>
        
        </AuthSplit>  




 
  
  </>
  )
}
