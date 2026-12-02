import { Box } from '@mui/material'
import { OTPInput, REGEXP_ONLY_DIGITS } from 'input-otp'

function Slot({ char, placeholderChar, isActive, error }) {
  const color = error ? '#d32f2f' : '#1976d2'
  return (
    <Box
      sx={{
        width: { xs: 48, sm: 56 },
        height: { xs: 56, sm: 64 },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 26,
        fontWeight: 600,
        borderRadius: 2,
        backgroundColor: 'background.paper',
        border: '1px solid',
        borderColor: error ? 'error.main' : isActive ? 'primary.main' : '#C4C4C4',
        boxShadow: isActive ? `0 0 0 1px ${color}` : 'none',
        transition: 'border-color .15s, box-shadow .15s',
      }}
    >
      {char ?? placeholderChar}
    </Box>
  )
}

export default function OtpField({ length = 4, error = false, ...props }) {
  return (
    <OTPInput
      maxLength={length}
      pattern={REGEXP_ONLY_DIGITS}
      {...props}
      render={({ slots }) => (
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: { xs: 1, sm: 1.5 } }}>
          {slots.map((slot, i) => (
            <Slot key={i} {...slot} error={error} />
          ))}
        </Box>
      )}
    />
  )
}