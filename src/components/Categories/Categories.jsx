import { Alert, Box, CircularProgress, Typography } from "@mui/material";
import { UseCategories } from "../../hooks/useCategories"
import CategoryItem from "./Categoriesitem";
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link as MuiLink } from '@mui/material'
import { Link as RouterLink } from 'react-router'
import { useTranslation } from "react-i18next";
export default function Categories() {
    const{t}=useTranslation();
    const{data:categories,isPending,isError}=UseCategories();
    
    
    if(isPending){
        return<CircularProgress/>
    }
    if(isError){
        return<Alert severity="error">Failed To Load Categories.</Alert>
    }
  return (
    <>
    <Box sx={{ py:5}}>


<Box sx={{display:'flex',justifyContent:'space-between',alignItems:'center',mb:3}}>

    
            <Typography variant="h5" >{t("home.shop by category")}</Typography>
            <MuiLink underline="hover" component={RouterLink} to={'/'} sx={{fontSize:14,display:'flex',alignItems:'center',gap:0.5,fontWeight:600}}>{t("home.view all")}
                <ArrowForwardIcon sx={{fontSize:14}}/>
            </MuiLink>
    
</Box>
    <Box sx={{display:'grid',gap:2,gridTemplateColumns: {
  xs: "repeat(2, 1fr)",
  sm: "repeat(3, 1fr)",
  md: "repeat(6, 1fr)",
},
    }}>
            
{
categories.map(category=>
    
<CategoryItem category={category}  key={category.id} />
        
   
)



}


    </Box>
        </Box>
    </>
  )
}
