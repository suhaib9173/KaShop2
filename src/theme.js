import { createTheme } from "@mui/material";



const lightPalette={
    mode:'light',
    primary:{
        main:'rgb(26, 23, 216)'
    },
    background:{
        default:'#fff'
    },
    text:{
        primary:'#1d1a1a'
    }
}


const darkPalette={
    mode:'dark',
    primary:{
        main:'rgb(26, 23, 216)'
    },
    background:{
        default:'#1d1a1a'
    },
    text:{
        primary:'#fff'
    }
}

export const getTheme=(mode)=>{
return createTheme({
    palette:mode==='light'?lightPalette:darkPalette,
    shape:{borderRadius:8},
    typography:{h1:{fontWeight:700},h2:{fontWeight:700},h3:{fontWeight:700},h4:{fontWeight:700,fontSize:'1.75rem'},h5:{fontWeight:600},h6:{fontWeight:600},button:{textTransform:'none',fontWeight:600}}
})
}
const theme=createTheme({
   
    palette:{
        mode:'dark',
        primary:{
            main:'#ef0505',
            contrastText:'#fff',
         
        },
      
    },
   
       
});
