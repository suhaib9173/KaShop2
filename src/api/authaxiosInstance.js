import axios from "axios";
import { useAuthStore } from "../store/useAuthSotre";
import { useLanguageStore } from "../store/useLanguageStore";

const authaxiosInstance=axios.create({
    
baseURL:import.meta.env.VITE_BASEURL,

});
authaxiosInstance.interceptors.request.use((config)=>{
    const token=useAuthStore.getState().token;
    if(token){
        config.headers.Authorization=`Bearer ${token}`;
        config.headers['Accept-Language']=useLanguageStore.getState().language;
    }
    return config;
})
export default authaxiosInstance;