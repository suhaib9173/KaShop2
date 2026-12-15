import { AppBar, Box, Button, IconButton, Toolbar, Tooltip, Typography } from "@mui/material";

import { Link } from "react-router";

import useThemeStore from "../../store/useThemeStore";
import DarkModeIcon from '@mui/icons-material/DarkMode';
import { useAuthStore } from "../../store/useAuthSotre";
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';

export default function Navbar() {
const token=useAuthStore((state)=>state.token);
const logout=useAuthStore((state)=>state.logout);
const toggleMode=useThemeStore((state)=>state.toggleMode);
const mode=useThemeStore((state)=>state.mode);
  return (
    <>
   <AppBar position="static">
<Toolbar>
  <Typography component={Link} to={'/'}   variant="h6"  sx={{flexGrow:1,textDecoration:'none',color:'inherit'}}>KaShop</Typography>
  <Tooltip>
    <IconButton onClick={toggleMode} color="inherit">
      {mode=='dark'?<DarkModeIcon/>:<LightModeOutlinedIcon/>}
    </IconButton>
  </Tooltip>
  <Box sx={{flexGrow:1}}>
<Button  color="inherit" component={Link} to={'/'}>Home</Button>
<Button  color="inherit" component={Link} to={'/cart'}>Cart</Button>

{token?<>
<Button  color="inherit" onClick={logout}>Logout</Button>
</>:<>
<Button  color="inherit" component={Link} to={'/login'}>Login</Button>
<Button color="inherit" component={Link} to={'/register'}>Register</Button>

</>}


  </Box>
</Toolbar>
   </AppBar>
    </>
  )
}
