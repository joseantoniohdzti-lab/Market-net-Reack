import HttpCliente from '../Servicios/HttpCliente';
import axios from 'axios';

const instancia = axios.create({
    baseURL: process.env.REACT_APP_URL_BASE
});

instancia.CancelToken = axios.CancelToken;
instancia.isCancel = axios.isCancel;



export const Ingresar = (usuario,dispatch) =>{
    return new Promise ((resolve, reject)=>{
        instancia.post("/api/Usuario/login",usuario).then(response =>{
            
            dispatch({
                type : "INICIAR_SESION",
                sesion : response.data,
                autenticado : true
            });

            resolve(response);

        }).catch((error)=>{
            resolve(error.response);
        });
    });
};

export const GetUsuario = (dispatch) =>{
    return new Promise((resovel, reject) =>{
        HttpCliente.get("api/Usuario").then(response => {

             // eslint-disable-next-line no-undef
             dispatch({
                type : "INICIAR_SESION",
                sesion : response.data,
                autenticado : true
            });


            resovel(response);
        }).catch(error => {
            resovel(error.response);
        })
    });
};