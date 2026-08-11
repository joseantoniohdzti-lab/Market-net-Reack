import axios from "axios";

axios.defaults.baseURL = process.env.REACT_APP_URL_BASE;

axios.interceptors.request.use((config)=> {
    
    const tokenSeguridad = window.localStorage.getItem("token"); 

    if(tokenSeguridad){
        config.headers.Authorization = "Bearer " + tokenSeguridad; 
        return config;
    }
    
},error =>{
    return Promise.reject(error);
});

const requestGenerico = {
    get : (url) => axios.get(url),
    post: (url,data) => axios.post(url,data),
    put : (url,data) => axios.put(url,data),
    delete : (url) => axios.delete(url)
};

export default requestGenerico;