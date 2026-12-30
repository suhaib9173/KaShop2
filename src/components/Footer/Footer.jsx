import { Box, Divider, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";


export default function Footer() {
  const{t}=useTranslation();
  return (
    <>
    
    <Box sx={{bgcolor:'primary.main',color:'white',p:3}}>

<Box sx={{display:'flex',flexWrap:'wrap',gap:2,justifyContent:'space-around'}}> 
<Box>
  <Typography variant="h4" sx={{fontWeight:600,mb:1}}>KaShop</Typography>
  <Typography variant="body2">{t('footer.description')}</Typography>
</Box>
<Box sx={{display:'flex',flexDirection:'column',gap:1.2}}>
  <Typography variant="h6" sx={{fontWeight:'bold'}}>{t('footer.quick links')}</Typography>
  <Box sx={{display:'flex',flexDirection:'column',gap:1}}>
  <Link color="inherit" to={`/`} >{t('footer.home')}</Link>
  <Link color="inherit" to={`/allproducts`} >{t('footer.products')}</Link>
  <Link color="inherit" to={`/cart`} >{t('footer.cart')}</Link>
  <Link color="inherit" to={`/profile`} >{t('footer.profile')}</Link>

  </Box>
</Box>

<Box sx={{display:'flex',flexDirection:'column',gap:1.2}}>
  <Typography variant="h6" sx={{fontWeight:'bold'}}>{t('footer.categories')}</Typography>
  <Box sx={{display:'flex',flexDirection:'column',gap:1}}>
  <Typography color="inherit" variant="body1"  >{t('footer.mobiles')}</Typography>
  <Typography color="inherit"  >{t('footer.clothes')}</Typography>
  <Typography color="inherit" >{t('footer.electronics')}</Typography>
  <Typography color="inherit"  >{t('footer.shoes')}</Typography>

  </Box>
</Box>




</Box>
<Divider sx={{mb:3,mt:3,borderBottomWidth:1,bgcolor:'#ffffff50'}}/>
<Typography variant="body1" sx={{textAlign:'center'}}> © 2026 KaShop. {t('footer.rights')}</Typography>
    </Box>
    </>
  )
}
