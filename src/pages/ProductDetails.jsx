
import useProduct from '../hooks/UseProduct'
import { useNavigate, useParams } from 'react-router';
import { Alert, Box, Button, Card, CardMedia, Chip, CircularProgress, Container, Divider, Rating, Typography } from '@mui/material';
import ReviewItem from '../components/ReviewItem/ReviewItem';


import { useAuthStore } from '../store/useAuthSotre';
import { Slide, toast } from 'react-toastify';
import useAddToCart from "../hooks/UseAddToCart";
import AddReview from '../components/AddReview/AddReview';
import { useTranslation } from 'react-i18next';



export default function ProductDetails() {
  const{t}=useTranslation();
 const token=useAuthStore((state)=>state.token);
const navigate=useNavigate();
    const{id}=useParams();
    const{data,isPending,isError}=useProduct(id);
const{mutate:addToCart,isPending:addToCartPending}=useAddToCart();
      if(isPending) return<CircularProgress/>
        if(isError) return<Alert severity='error'>Failed To Load Product Details.</Alert>
      const inStock=data.quantity>0;
 const handleAddToCart=()=>{
  if(!token){
    navigate('/login');
    return;
  }
  addToCart(data.id,{
    onSuccess:()=>{
toast.success('Added To Cart', {
position: "top-right",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "colored",
transition: Slide,
});
    },
    onError:()=>{
toast.error("Failed to add product to cart");
    }
  });
 }
  return (
    <Container maxWidth="xl" sx={{py:4}}>
      <Box sx={{display:'grid',gap:4,alignItems:'flex-start',gridTemplateColumns:{xs:'1fr',md:'1fr 1fr'}}}>
        <Card sx={{borderRadius:3}}>
          <CardMedia component="img" image={data.image} alt={data.name} sx={{objectFit:'contain',width:'100%',aspectRatio:'1/1'}} />
        </Card>
        <Card sx={{p:3,borderRadius:3}}>
          <Typography variant="h4">{data.name}</Typography>
          <Box sx={{display:'flex',gap:1,alignItems:'center',flexWrap:'wrap'}}>
            <Rating value={Number(data.rate ?? data.rating ?? 0)} readOnly />
            <Typography>{data.rate ?? data.rating ?? 0}</Typography>
            <Typography variant="caption" color="text.secondary">({(data.reviews ?? []).length} {t("products.reviews")})</Typography>
          </Box>
          <Typography variant="h5" sx={{fontSize:28,fontWeight:700,my:3}}>${Number(data.price).toFixed(2)}</Typography>
          <Chip size="small" sx={{mb:1}} color={inStock?'success':'error'} label={inStock?'In Stock':'Out of Stock'} />
          <Typography variant="body2" sx={{color:'text.secondary',lineHeight:1.6,mb:2}}>{data.description}</Typography>
          <Button variant="contained" disabled={!inStock || addToCartPending} onClick={handleAddToCart} fullWidth>{t("products.add to cart")}</Button>
        </Card>
      </Box>
      <Divider sx={{my:3,borderBottomWidth:3}} />
     <AddReview productId={id}/>
      {(data.reviews ?? []).map((review,index) => <ReviewItem key={review.id ?? index} review={review}/>)}
    </Container>
  )
}
