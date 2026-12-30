

import { Alert, Box, Button, CircularProgress, Typography } from '@mui/material';
import { useAuthStore } from '../../store/useAuthSotre';
import { Link } from 'react-router';
import CartSummary from '../../components/Cart/CartSummary/CartSummary';
import CartItem from '../../components/Cart/CartItem/CartItem';
import useCart from "../../hooks/UseCart";
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import UseClearCart from '../../hooks/UseClearCart';
import Swal from 'sweetalert2';
import { useTranslation } from 'react-i18next';

export default function CartItems() {
  const { t } = useTranslation();
 const token=useAuthStore((state)=>state.token);
    const{data,isPending,isError}=useCart();
    const{mutate:clearCart,isPending:clearCartPending}=UseClearCart();
  
const handleClearCart = async () => {
  const result = await Swal.fire({
    title: t('cart.are you sure'),
    text: t('cart.clear message'),
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d32f2f',
    cancelButtonColor: '#6e7881',
    confirmButtonText: t('cart.confirm clear'),
    cancelButtonText: t('cart.cancel'),
  })

  if (result.isConfirmed) {
    clearCart(undefined, {
      onSuccess: () => {
        Swal.fire({
          title: 'Cleared!',
          text: 'Your cart is now empty.',
          icon: 'success',
          timer: 1500,
          showConfirmButton: false,
        })
      },
    })
  }
}


if(!token){
    return(
        <Box sx={{display:'flex',flexDirection:'column',gap:3,alignItems:'center',justifyContent:'center',minHeight:'80vh'}}>
            <Typography>Please Login To View Cart Items.</Typography>
            <Button variant='contained' component={Link} to={'/login'}>Login</Button>
        </Box>
        
        
    )
}





    if(isPending){
        return <CircularProgress/>
    }
    if(isError){
        return <Alert severity='error'>Failed To Load CartItems.</Alert>
    }

    if(data.items.length==0){
        return(
            <Box sx={{display:'flex',flexDirection:'column',gap:3,alignItems:'center',justifyContent:'center',minHeight:'80vh'}}>
                <Typography variant='h4'>Cart is Empty</Typography>
                 <Button variant='contained' component={Link} to={'/'}>ShopNow</Button>
            </Box>
        )
    }
  return (
  <>

  
<Box sx={{display:'grid',gap:3,gridTemplateColumns:{
    xs:'1fr',
    md:'2fr 1fr'
},mt:3}}>
    <Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
    <Typography variant='h4'> {t('cart.shopping cart')} ({data.items.length} {data.items.length === 1 ? 'item' : 'items'})</Typography>

    
  <Button
    color="error"
    startIcon={<DeleteForeverIcon />}
    onClick={handleClearCart}
    disabled={clearCartPending}
  >
  {t('cart.clear cart')}
  </Button>
          
</Box>
{
    data?.items.map(item=>
        <CartItem item={item} key={item.productId} />
    )
}

</Box>
<Box>

<CartSummary total={data.cartTotal}/>

</Box>
<Button variant='contained' fullWidth component={Link} to={`/checkout`}>{t('cart.proceed to checkout')}</Button>
</Box>
  
  </>
  )
}
