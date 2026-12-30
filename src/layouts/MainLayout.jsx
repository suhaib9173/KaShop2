
import Navbar from '../components/Navbar/Navbar'
import Footer from '../components/Footer/Footer'
import { Outlet } from 'react-router'
import { Box } from '@mui/material'
    
    export default function MainLayout() {
      return (
   <>
   <Box sx={{display:'flex',flexDirection:'column',minHeight:'100vh'}}>

   <Navbar/>
   <Box sx={{flex:1}}>

   <Outlet/>
   </Box>
   <Footer/>
   </Box>
   </>
      )
    }
    