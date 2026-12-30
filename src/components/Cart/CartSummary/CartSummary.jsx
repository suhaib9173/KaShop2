import { Button, Divider, Paper, Typography } from '@mui/material'
import { useTranslation } from 'react-i18next'


export default function CartSummary({total}) {
 const{t}=useTranslation();
  return (
   <>
   <Paper sx={{p:3}}>
   <Typography variant='h4'sx={{p:1}}>{t('cart.order summary')}</Typography>
   <Divider/>
   <Typography variant='h6'sx={{my:1}}>{t('cart.total')} : ${total}</Typography>
   <Button variant='contained' fullWidth>{t('cart.checkout')}</Button>
   
   </Paper>
   </>
  )
}
