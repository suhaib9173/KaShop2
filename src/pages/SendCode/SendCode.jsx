import { yupResolver } from '@hookform/resolvers/yup';
import { Alert, Box, Button, TextField, Typography } from '@mui/material'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import {  sencCodeSchema } from '../../validations/authSchema';
import axios from 'axios';
import AuthSplit from '../../components/Auth/AuthSplit/AuthSplit';
import { toast } from 'react-toastify';
import KeyboardBackspaceOutlinedIcon from '@mui/icons-material/KeyboardBackspaceOutlined';
import { Link, useNavigate } from 'react-router';

export default function SendCode() {
    const navigate=useNavigate();
    const[serverError,setServerError]=useState(null);
    const[success,setSuccess]=useState(false);
    const{register,handleSubmit,formState:{errors,isSubmitting}}=useForm({
resolver:yupResolver(sencCodeSchema),mode:'onBlur'
    });
    const Onsubmit=async(data)=>{
        try{
            const response =await axios.post(`https://knowledgeshop.runasp.net/api/auth/Account/SendCode`,data);
            setSuccess(true);
            toast.success("Verification code sent successfully to your email");
            navigate('/resetPassword');
            
        }catch(err){
            setServerError(err.response?.data?.message || 'Failed to send the verification code.');
              toast.error("Failed to send the verification code. Please try again.");
              
        }
    }
  return (
    <>
  
<AuthSplit brandTitle={"Secure account recovery."}
 brandDescription={"We'll email a one-time 4-digit verification code so you can safely reset your password."}>
<Box sx={{display:'flex',alignItems:'center',gap:1,mb:3,color:'text.secondary',textDecoration:'none'}} component={Link} to={'/login'} >
    <KeyboardBackspaceOutlinedIcon fontSize='small'/>
<Typography  sx={{fontSize:16}}>Back to Sign In</Typography>
</Box>
  
     
<Typography variant='h4' component={'h1'} sx={{textAlign:'center',mb:3,fontWeight:700}}>
    Reset Password
</Typography>
<Typography sx={{color:'text.secondary',width:"100%"}}>Enter the email address associated with your Shoply account and
we'll send you a verification code.</Typography>
{serverError?<Alert severity='error'>{serverError}</Alert>:null}
<Box component={'form'} onSubmit={handleSubmit(Onsubmit)}>
<TextField label={'Email'} type='email' autoComplete='email' {...register('email')} fullWidth margin='normal' error={errors.email} helperText={errors.email?.message}></TextField>
<Button type='submit' variant='contained' fullWidth sx={{mt:3}} disabled={isSubmitting}>{isSubmitting?"Loading...":"Send Verification Code "}</Button>
</Box>
    
</AuthSplit>

    
    </>
  )
}
