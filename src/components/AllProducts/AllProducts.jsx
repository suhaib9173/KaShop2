import { Alert, Box, Button, Card, CircularProgress, Container, Divider, InputAdornment, MenuItem, Pagination, Popover, Select, TextField, Typography } from "@mui/material";
import UseAllProducts from "../../hooks/useAllProducts"
import { useState } from "react";
import ProductsCard from "../Products/ProductsCard";
import SearchIcon from '@mui/icons-material/Search';


export default function AllProducts() {
    const[page,setPage]=useState(1);
    const[sortBy,setSort]=useState('price');
    const[ascending,setAscending]=useState(false);
    const[minPrice,setMinPrice]=useState('');
    const[maxPrice,setMaxPrice]=useState('');
    const[anchorEl,setAnchorEl]=useState(null);
    const[filters,setFilters]=useState({});
    const[search,setSearch]=useState('');
    const{data:products,isPending,isError}=UseAllProducts({
        page,
        limit:12,
       sortBy,
       ascending,
       ...filters,
       search
    });
    if(isPending){
        return<CircularProgress/>
    }
    if(isError){
        return<Alert severity="error">Error To Load All Products.</Alert>
    }
const totalPages=Math.ceil(products.totalCount / products.limit);





  return (
    <>
    <Container maxWidth='xl'>
     <Box
  sx={{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    flexWrap: 'wrap',
    gap: 1.5,
    p: 2,
    my: 3,
    bgcolor: 'action.hover',
    borderRadius: 3
  }}
>
<TextField      slotProps={{
    input: {
        startAdornment: (
            <InputAdornment position="start">
                <SearchIcon />
            </InputAdornment>
        )
    }
}} sx={{width:350,background:'background.paper'}} placeholder="Search Products..." value={search} onChange={(e)=>{
    setSearch(e.target.value);
    setPage(1);
}}></TextField>

<Button variant="outlined" onClick={(e)=>setAnchorEl(e.currentTarget)}>
    Filter
</Button>
<Popover
open={Boolean(anchorEl)}
onClose={()=>setAnchorEl(null)}
anchorEl={anchorEl}
anchorOrigin={
    {horizontal:'left',
        vertical:'bottom'
    }
}
>
<Box sx={{display:'flex',flexDirection:'column',gap:2,width:250,p:3}}>
<Typography variant="body2" sx={{fontWeight:600}}>Price Range</Typography>
   <TextField
                            label="Min Price"
                            type="number"
                            size="small"
                            value={minPrice}
                            onChange={(e) => setMinPrice(e.target.value)}
                        />

                        <TextField
                            label="Max Price"
                            type="number"
                            size="small"
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(e.target.value)}
                        />
                         <Button
        variant="contained"
        fullWidth
        onClick={() => {
            setPage(1);
            setAnchorEl(null);
            setFilters({minPrice,maxPrice});
        }}
    >
        Apply
    </Button>
     <Button
        variant="contained"
        fullWidth
        onClick={() => {
          setMinPrice('');
          setMinPrice('');
            setPage(1);
            setAnchorEl(null);
              setFilters({});
        }}
    >
        Reset
    </Button>
</Box>

</Popover>
<Box sx={{flexGrow:1}}/>
  <Typography variant="body2" color="text.secondary">
    Sort by:
  </Typography>

  <Select
    size="small"
    value={sortBy}
    sx={{
      minWidth: 110,
      borderRadius: 5,
      bgcolor: 'background.paper',
      fontSize: 14
    }}
    onChange={(e) => {
      setSort(e.target.value);
      setPage(1);
    }}
  >
    <MenuItem value="price">Price</MenuItem>
    <MenuItem value="name">Name</MenuItem>
    <MenuItem value="rate">Rating</MenuItem>
  </Select>

  <Select
    size="small"
    value={ascending}
    sx={{
      minWidth: 145,
      borderRadius: 5,
      bgcolor: 'background.paper',
      fontSize: 14
    }}
    onChange={(e) => {
      setAscending(e.target.value);
      setPage(1);
    }}
  >
    <MenuItem value={true}>Ascending</MenuItem>
    <MenuItem value={false}>Descending</MenuItem>
  </Select>

</Box>
   
    <Box sx={{display:'grid',py:3,gap:4,gridTemplateColumns:{
        xs:'1fr',
        md:'1fr 1fr 1fr 1fr'
    }}}>
{
    products.data.map((product)=>{
        return <Card key={product.id}>
<ProductsCard products={product}/>
        </Card>
    })
}
        
    </Box>
    <Divider sx={{mb:3,mt:3,borderBottomWidth:1}}/>
    <Pagination sx={{display:'flex',justifyContent:'center'}} count={totalPages} page={page} color="primary" onChange={(_,value)=>setPage(value)} />
     </Container>
    </>
  )
}
