import { Box, List, ListItemButton, ListItemText, Paper } from "@mui/material";
import { Link, Outlet } from "react-router";

export default function ProfileLayout() {
  return (
    <>
    
    <Box sx={{display:'grid',gap:3,p:3,gridTemplateColumns:{
        xs:'1fr',
        md:'250px 1fr'
    }}}>
<Paper>
    <List>
        <ListItemButton component={Link} to={`/profile`}>
            <ListItemText primary="Info"/>
        </ListItemButton>
        <ListItemButton component={Link} to={`/profile/orders`}>
            <ListItemText primary="Orders"/>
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
