import React from 'react'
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


 const queryClient = new QueryClient();
export default function App() {
 const mode=useThemeStore((state)=>state.mode);
 const theme=getTheme(mode);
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
