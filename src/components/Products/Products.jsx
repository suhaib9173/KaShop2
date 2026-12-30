import { Alert, Box, CircularProgress, Typography } from "@mui/material";
import UseProducts from "../../hooks/UseProducts"
import ProductCard from "./ProductsCard";
import { Link as MuiLink } from '@mui/material'
import { Link } from 'react-router'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useTranslation } from "react-i18next";

export default function Products() {
  const {t}=useTranslation();
    const{data,isPending,isError}=UseProducts();
    console.log(data);
    if(isPending){
        return<CircularProgress/>
    }
    if(isError){
        return <Alert severity="error">Failed To Load Products.</Alert>
    }
  return (
  <>
  <Box sx={{display:'flex',justifyContent:'space-between',mb:3}}>
  <Typography variant="h5">{t("home.featured products")}</Typography>
  <MuiLink sx={{display:'flex',alignItems:'center',gap:0.5,fontWeight:600}} underline="hover" component={Link} to={'/allproducts'}>{t("home.explore all products")}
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
