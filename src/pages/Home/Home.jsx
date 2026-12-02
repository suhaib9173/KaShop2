
import { useAuthStore } from "../../store/useAuthSotre";
import Categories from "../../components/Categories/Categories";
import Products from "../../components/Products/Products";
import { Alert, Box, Container } from "@mui/material";





export default function Home() {
const token=useAuthStore((state)=>state.token);
  return (
 <>



 <Box sx={{bgcolor:'background.default'}}>

 {token?<Alert severity="success">Welcome Back!</Alert>:null}
  <Container maxWidth="xl" sx={{py:3}}>

<Categories/>
<Products/>
  </Container>


 </Box>
 </>
  )
}
