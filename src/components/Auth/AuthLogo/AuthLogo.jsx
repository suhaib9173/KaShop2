import { Box, Typography } from "@mui/material";
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';

export default function AuthLogo() {
  return (
<>
<Box  sx={{display:"flex",alignItems:'center',gap:1.5}}>
<ShoppingBagOutlinedIcon  sx={{bgcolor:'primary.main',color:'white',borderRadius:2,fontSize:36,p:1}}/>
<Typography variant="h6" sx={{fontWeight:700,color:'text.primary'}}>Shoply</Typography>

</Box>

</>
  )
}
