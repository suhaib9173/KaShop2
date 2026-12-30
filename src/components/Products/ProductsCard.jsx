import { Box, Button, Card, CardActionArea, CardContent, CardMedia, Divider, Rating, Typography } from '@mui/material';
import { Link, useNavigate } from 'react-router';
import AddShoppingCartOutlinedIcon from '@mui/icons-material/AddShoppingCartOutlined';
import { toast } from 'react-toastify';
import { useAuthStore } from '../../store/useAuthSotre';
import useAddToCart from '../../hooks/useAddToCart';
import { useTranslation } from 'react-i18next';

export default function ProductsCard({products}) {
  const{t}=useTranslation();
  const token = useAuthStore(state => state.token);
  const navigate = useNavigate();
  const {mutate, isPending} = useAddToCart();
  const add = () => {
    if (!token) return navigate('/login');
    mutate(products.id, {onSuccess: () => toast.success('Added To Cart'), onError: () => toast.error('Failed to add product to cart')});
  };
  return <Card variant="outlined" sx={{borderRadius:2,display:'flex',flexDirection:'column'}}>
    <CardActionArea component={Link} to={`/products/${products.id}`}>
      <CardMedia component="img" image={products.image} alt={products.name} sx={{height:220,objectFit:'contain'}} />
      <Divider />
      <CardContent sx={{display:'flex',flexDirection:'column',gap:2}}>
        <Typography variant="h6" sx={{fontSize:16}}>{products.name}</Typography>
        <Box sx={{display:'flex',justifyContent:'space-between',flexWrap:'wrap',gap:1}}>
          <Typography variant="h6">${Number(products.price).toFixed(2)}</Typography>
          <Rating value={Number(products.rate ?? products.rating ?? 0)} readOnly size="small" />
        </Box>
      </CardContent>
    </CardActionArea>
    <Box sx={{p:2,pt:0,mt:'auto'}}><Button sx={{display:'flex',gap:0.5}} fullWidth variant="contained" startIcon={<AddShoppingCartOutlinedIcon/>} onClick={add} disabled={isPending || products.quantity === 0}>{t('home.add to cart')}</Button></Box>
  </Card>;
}
