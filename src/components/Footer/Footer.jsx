import { Box, Divider, Typography } from "@mui/material";
import { Link } from "react-router";


export default function Footer() {
  return (
    <>
    
    <Box sx={{bgcolor:'primary.main',color:'white',p:3}}>

<Box sx={{display:'flex',flexWrap:'wrap',gap:2,justifyContent:'space-around'}}> 
<Box>
  <Typography variant="h4" sx={{fontWeight:600,mb:1}}>KaShop</Typography>
  <Typography variant="body2">Everything you need in one place.</Typography>
</Box>
<Box sx={{display:'flex',flexDirection:'column',gap:1.2}}>
  <Typography variant="h6" sx={{fontWeight:'bold'}}>Quick Links</Typography>
  <Box sx={{display:'flex',flexDirection:'column',gap:1}}>
  <Link color="inherit" to={`/`} >Home</Link>
  <Link color="inherit" to={`/allproducts`} >Products</Link>
  <Link color="inherit" to={`/cart`} >Cart</Link>
  <Link color="inherit" to={`/profile`} >Profile</Link>

  </Box>
</Box>

<Box sx={{display:'flex',flexDirection:'column',gap:1.2}}>
  <Typography variant="h6" sx={{fontWeight:'bold'}}>Categories</Typography>
  <Box sx={{display:'flex',flexDirection:'column',gap:1}}>
  <Typography color="inherit" variant="body1"  >Mobile</Typography>
  <Typography color="inherit"  >Clothes</Typography>
  <Typography color="inherit" >Electronies</Typography>
  <Typography color="inherit"  >Shoes</Typography>

  </Box>
</Box>




</Box>
<Divider sx={{mb:3,mt:3,borderBottomWidth:1,bgcolor:'#ffffff50'}}/>
<Typography variant="body1" sx={{textAlign:'center'}}> © 2026 KaShop. All rights reserved.</Typography>
    </Box>
    </>
  )
}
