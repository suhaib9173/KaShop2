import {  useParams } from "react-router"
import useProductsByCategory from "../hooks/useProductsByCategory";
import { Alert, Box, Card,  CircularProgress, } from "@mui/material";
import ProductsCard from "../components/Products/ProductsCard";

export default function ProductsByCategory() {
    const{id}=useParams();
    const{data:products,isPending,isError}=useProductsByCategory(id);
    console.log(products);
    if(isPending){
        return<CircularProgress/>
    }
    if(isError){
        return<Alert severity="error">Failed to Load Products..</Alert>
    }
  return (
    <>
   <Box sx={{py:3,display:'grid',gap:3,gridTemplateColumns:{
    xs:'1fr',
    md:'1fr 1fr 1fr 1fr'
   }}}>
{
    products.map((product)=>{
        return  <>
     
        
        <Card sx={{p:3,transition: 'transform 0.3 ease','&:hover':{
            transform:'scale(1.05)'
        }}} key={product.id} >
<ProductsCard products={product}/>
        </Card>
           
        </>
    })
}

   </Box>
    </>
  )
}
