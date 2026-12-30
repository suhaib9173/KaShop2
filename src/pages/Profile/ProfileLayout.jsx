import { Box, List, ListItemButton, ListItemText, Paper } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Link, Outlet } from "react-router";

export default function ProfileLayout() {
    const{t}=useTranslation();
  return (
    <>
    
    <Box sx={{display:'grid',gap:3,p:3,gridTemplateColumns:{
        xs:'1fr',
        md:'250px 1fr'
    }}}>
<Paper>
    <List>
        <ListItemButton component={Link} to={`/profile`}>
            <ListItemText primary={t('profile.info')}/>
        </ListItemButton>
        <ListItemButton component={Link} to={`/profile/orders`}>
            <ListItemText primary={t('profile.orders')}/>
        </ListItemButton>
    </List>
</Paper>
<Paper sx={{p:3}}>
    <Outlet/>
    </Paper>


    </Box>
    </>
  )
}
