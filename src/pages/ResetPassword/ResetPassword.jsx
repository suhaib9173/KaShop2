import { yupResolver } from '@hookform/resolvers/yup'
import {
  Alert,
  Box,
  Button,
  FormHelperText,
  TextField,
  Typography,
} from '@mui/material'
import axios from 'axios'
import  { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router'
import AuthSplit from '../../components/Auth/AuthSplit/AuthSplit'
import KeyboardBackspaceOutlinedIcon from '@mui/icons-material/KeyboardBackspaceOutlined'
import { resetPassSchema } from '../../validations/authSchema'
import OtpField from './OtpField'

export default function ResetPassword() {
  const navigate = useNavigate()
  const [serverError, setServerError] = useState(null)

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(resetPassSchema),
    mode: 'onBlur',
    defaultValues: { code: '' },
  })

  const onSubmit = async (data) => {
    setServerError(null)
    try {
      await axios.patch(
        `https://knowledgeshop.runasp.net/api/auth/Account/ResetPassword`,
        data
      )
      navigate('/login')
    } catch (err) {
      setServerError(
        err.response?.data?.message || 'Something went wrong. Try again.'
      )
    }
  }

  return (
    <AuthSplit brandTitle="Secure account recovery." brandDescription="We'll email a one-time 4-digit verification code so you can safely reset your password.">
      <Box component={Link} to="/login" sx={{display:'flex',alignItems:'center',gap:1,mb:3,color:'text.secondary'}}>
        <KeyboardBackspaceOutlinedIcon fontSize="small"/> Back to Sign In
      </Box>
          <Typography
            variant="h4"
            component="h1"
            sx={{ textAlign: 'center', fontWeight: 700 }}
          >
            Reset Password
          </Typography>
          <Typography
            sx={{ textAlign: 'center', color: 'text.secondary', mt: 1, mb: 3 }}
          >
            Enter the code we sent to your email and choose a new password.
          </Typography>

          {serverError ? (
            <Alert severity="error" sx={{ mb: 2 }}>
              {serverError}
            </Alert>
          ) : null}

          <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <TextField
              label="Email"
              type="email"
              autoComplete="email"
              fullWidth
              margin="normal"
              {...register('email')}
              error={!!errors.email}
              helperText={errors.email?.message}
            />

            <Controller
              name="code"
              control={control}
              render={({ field }) => (
                <Box sx={{ my: 2 }}>
                  <OtpField
                    length={4}
                    value={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    error={!!errors.code}
                  />
                  {errors.code && (
                    <FormHelperText error sx={{ textAlign: 'center', mt: 1 }}>
                      {errors.code.message}
                    </FormHelperText>
                  )}
                </Box>
              )}
            />

            <TextField
              label="New password"
              type="password"
              autoComplete="new-password"
              fullWidth
              margin="normal"
              {...register('newPassword')}
              error={!!errors.newPassword}
              helperText={errors.newPassword?.message}
            />

            <Button
              disabled={isSubmitting}
              type="submit"
              variant="contained"
              fullWidth
              size="large"
              sx={{ mt: 3, py: 1.4, fontWeight: 700 }}
            >
              {isSubmitting ? 'Loading...' : 'Reset password'}
            </Button>
          </Box>
    </AuthSplit>
  )
}