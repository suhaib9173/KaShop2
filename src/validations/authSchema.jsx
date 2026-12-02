
import * as yup from 'yup';

 export const registerSchema = yup.object({
  userName: yup.string()
    .required("UserName is required")
    .matches(
      /^[a-zA-Z0-9_]{6,20}$/,
      "UserName must be 6-20 characters, letters, numbers or underscore"
    ),

  fullName: yup.string()
    .required("Full name is required")
    .matches(
      /^[\p{L}]+(?:[ '-][\p{L}]+)*$/u,
      "Full name must contain letters only"
    )
    .min(5, "Full name must be at least 5 characters"),

  email: yup.string()
    .required("Email is required")
    .email("Invalid email address")
    .max(254, "Email is too long"),

  phoneNumber: yup.string()
    .required("Phone number is required")
    .matches(
      /^05[0-9]{8}$/,
      "Phone number must start with 05 and contain 10 digits"
    ),

  password: yup.string()
    .required("Password is required")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).{8,64}$/,
      "Password must contain uppercase, lowercase, number, special character and be 8-64 characters"
    ),

  
});


export const loginSchema=yup.object({
    
  
    email:yup.string().required("Email is required").email("Invalid Email").min(8).max(30),
    password:yup.string().required("Password is required").min(6,"password muust be contain at least 6 char")
    .matches(/[A-Z]/,"Password must be contain upper letter")
    .matches(/[a-z]/,"Password must be contain lower letter")
    .matches(/[0-9]/,"Password must be contain number"),
    
})

export const sencCodeSchema = yup.object({
 
 
  email: yup.string()
    .required("Email is required")
    .email("Invalid email address")
    .max(254, "Email is too long"),
 

 
});



export const resetPassSchema = yup.object({
  email: yup.string()
    .required("Email is required")
    .email("Invalid email address")
    .max(254, "Email is too long"),

code: yup
  .string()
  .required('Verification code is required')
  .matches(/^\d{4}$/, 'Code must be 4 digits'),
  newPassword: yup.string()
    .required("New password is required")
    .min(8, "Password must be at least 8 characters")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]+$/,
      "Password must contain uppercase, lowercase, number, and special character"
    ),
});