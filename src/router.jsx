import { createBrowserRouter } from "react-router";
import MainLayout from "./layouts/MainLayout";


import AuthLayout from "./layouts/AuthLayout";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import Home from "./pages/Home/Home.jsx";
import SendCode from "./pages/SendCode/SendCode.jsx";
import ResetPassword from "./pages/ResetPassword/ResetPassword.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import CartItems from "./pages/Cart/CartItems.jsx";
import ProtectedRouter from "./components/ProtectedRouter/ProtectedRouter.jsx";
import CheckOut from "./pages/checkout/CheckOut.jsx";
import ProductsByCategory from "./pages/ProductsByCategory.jsx";
import ProfileLayout from "./pages/Profile/ProfileLayout.jsx";
import ProfileInfo from "./pages/Profile/ProfileInfo.jsx";
import ProfileOrders from "./pages/Profile/ProfileOrders.jsx";
import AllProducts from "./components/AllProducts/AllProducts.jsx";






const router=createBrowserRouter([
    {
path:'/',
element:<MainLayout/>,
children:[
    {
        index:true,
        element:
       

            <Home/>
      
    },{
        path:'/products/category/:id',
        element:<ProductsByCategory/>
    },{
        path:'/allproducts',
        element:<AllProducts/>
    }
   ,{
element:<ProtectedRouter/>,
children:[
    {
path:'/cart',
element:<CartItems/>
    },{
        path:'/checkout',
        element:<CheckOut/>
    },{
        path:'profile',
        element:<ProfileLayout/>,
        children:[
            {
                index:true,
                element:<ProfileInfo/>
            },{
                path:'orders',
                element:<ProfileOrders/>
            }
        ]
    }
]
   },
     {
        path:'products/:id',
        element:<ProductDetails/>
    }
]
    },
    {
element:<AuthLayout/>,
children:[
    {
        path:'/login',element:<Login/>
    },
    {
        path:'/register',element:<Register/>
    }
    ,
    {
        path:'/sendcode',element:<SendCode/>
    },
    {
        path:'/forgetPassword',element:<SendCode/>
    }
    ,
    {
        path:'/resetpassword',element:<ResetPassword/>
    }

]



    }
])
export default router;