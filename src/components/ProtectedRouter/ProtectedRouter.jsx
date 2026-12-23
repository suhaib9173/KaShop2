import { Navigate, Outlet } from "react-router";
import { useAuthStore } from "../../store/useAuthSotre"

export default function ProtectedRouter({children}) {
const token=useAuthStore((state)=>state.token);
if(!token){
    return <Navigate to={`/login`}/> 
}
 return <Outlet/>;
}
