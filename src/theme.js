import { createTheme } from "@mui/material";


const lightPalette={
    mode:'light',
    primary: { main: '#0F766E', dark: '#115E59', contrastText: '#fff' },
  secondary: { main: '#F59E0B', contrastText: '#fff' },
  success: { main: '#16A34A' },
  error: { main: '#DC2626' },
    background:{
        default:'#fff',
        paper: '#FFFFFF'
    },
    text:{
        primary:'#1d1a1a'
    }
}


const darkPalette={
    mode:'dark',
   
   
      
    primary: { main: '#14B8A6', dark: '#0F766E', contrastText: '#fff' },
  secondary: { main: '#F59E0B', contrastText: '#fff' },
  success: { main: '#16A34A' },
  error: { main: '#DC2626' },
  background: { default: '#0F172A', paper: '#1E293B' },
  text: { primary: '#F8FAFC', secondary: '#94A3B8' },

}

export const getTheme=(mode,dir)=>{
return createTheme({
    palette:mode==='light'?lightPalette:darkPalette,
    direction:dir,
    shape:{borderRadius:8},

    components: {
  MuiCssBaseline: {
    styleOverrides: {
      a: {
         color: "inherit",
        textDecoration: "none",
        "&:hover": {
          textDecoration: "none",
        },
      },
    },
  },
},
    typography:
    {
    fontFamily:dir=='rtl'?'Cairo':'Inter'   ,
        button:{
textTransform:'capitalize',
fontWeight:600,
        },
        h1:{fontWeight:700},h2:{fontWeight:700},h3:{fontWeight:700},h4:{fontWeight:700,fontSize:'1.75rem'},h5:{fontWeight:600},h6:{fontWeight:600}}
})
}

   
       