import { Card, CardActionArea, CardContent, Typography } from "@mui/material";
import CategoryOutlinedIcon from "@mui/icons-material/CategoryOutlined";
import { Link } from "react-router";

export default function CategoryItem({category}) {
    
  return (
 <Card variant="outlined" sx={{borderRadius:3}} >
    <CardActionArea component={Link} to={`/Products/category/${category.id}`}>
        <CardContent sx={{py:2.5,textAlign:'center'}}>
            <CategoryOutlinedIcon  sx={{borderRadius:'50%',color:'#0F766E',bgcolor:'#E6F4F1',p:2,boxSizing:'content-box',fontSize:26}} />
            <Typography variant="h6" sx={{mt:1}}>{category.name}</Typography>
        </CardContent>
    </CardActionArea>
 </Card>
  )
}
