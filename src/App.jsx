import  { useEffect } from 'react'
import { RouterProvider } from 'react-router'
import router from './router'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
  import { ToastContainer } from 'react-toastify';
  
import {
  useQuery,
  useMutation,
  useQueryClient,
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'


import { CssBaseline, ThemeProvider } from '@mui/material';

import useThemeStore from './store/useThemeStore';
import { getTheme } from './theme';

import { useLanguageStore } from './store/useLanguageStore';

import i18n from './i18n';



 const queryClient = new QueryClient();
export default function App() {
 const mode=useThemeStore((state)=>state.mode);
 const language=useLanguageStore((state)=>state.language);
 const dir=language=='en'?'ltr':'rtl';
 const theme=getTheme(mode,dir);
 useEffect(()=>{

   i18n.changeLanguage(language);
   document.documentElement.dir=language=='ar'?'rtl':'ltr'
   document.documentElement.lang=language;
 },[language])
  return (
    <>
 <ThemeProvider theme={theme}>

        <QueryClientProvider client={queryClient}>

<CssBaseline/>
    <RouterProvider router={router}/>
 <ToastContainer   />
          <ReactQueryDevtools initialIsOpen={false} />
       </QueryClientProvider>
 </ThemeProvider>
  
    
    
    </>
  )
}
