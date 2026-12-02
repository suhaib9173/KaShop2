import { Alert, Box, CircularProgress, Typography } from "@mui/material";
import UseProducts from "../../hooks/UseProducts"
import ProductCard from "./ProductsCard";
import { Link as MuiLink } from '@mui/material'
import { Link, Link as RouterLink } from 'react-router'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export default function Products() {
    const{data,isPending,isError}=UseProducts();
    if(isPending){
        return<CircularProgress/>
    }
    if(isError){
        return <Alert severity="error">Failed To Load Products.</Alert>
    }
  return (
  <>
  <Box sx={{display:'flex',justifyContent:'space-between',mb:3}}>
  <Typography variant="h5">Featured Products</Typography>
  <MuiLink sx={{display:'flex',alignItems:'center',gap:0.5,fontWeight:600}} underline="hover" component={Link} to={'/'}>Explore all products
   <ArrowForwardIcon sx={{fontSize:14}}/></MuiLink>

  </Box>
  <Box sx={{display:'grid',gap:4,gridTemplateColumns:{
    xs:'repeat(2,1fr)',
    sm:'repeat(3,1fr)',
    md:'repeat(4,1fr)'
  }}}>

  {
data.map(products=>
<ProductCard key={products.id} products={products}/>
)





  }
  </Box>
  </>
  )
}
