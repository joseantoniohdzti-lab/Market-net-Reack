import axios from 'axios';
import HttpCliente from "../Servicios/HttpCliente";
import { uploadImage } from '../Firebase';
const instancia = axios.create({
    baseURL: process.env.REACT_APP_URL_BASE
});

instancia.CancelToken = axios.CancelToken;
instancia.isCancel = axios.isCancel;

export const RegistrarUsuarios = (usuario,dispatch) =>{
    return new Promise((resolve, eject)=>{
        instancia.post("/api/Usuario/Registrar",usuario).then(response => {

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


export const ActualizarUsuario = async (id,usuario,dispatch) =>{

    if(usuario.file){
        const url = await uploadImage(usuario.file);
        usuario.imagen = url;
    }

    return new Promise((resolve, reject)=>{
        HttpCliente.put(`/api/Usuario/Actualizar/${id}`,usuario)
        .then(response =>{

              dispatch({
                type : "ACTUALIZAR_USUARIO",
                nuevoUsuario : response.data,
                autenticado : true
            });

            resolve(response);
        }).catch(error=>{
            reject(error.response);
        });      
    });
};


export const listadoUsuarios = (request) =>{
  return new Promise((resolve, reject) => {

    HttpCliente.get(`/api/Usuario/ObtenerUsuarios?pageNumber=${request.pageIndex}&pageSize=${request.pageSize}&search=${request.search}`)
    .then(response => {
        resolve(response);
    }).catch(error => {
       reject(error.response);
    });

  });
};

export const ActualizarRol = (id,roles,dispatch) =>{
    return new  Promise((resolve, reject)=>{
        HttpCliente.put(`/api/Usuario/AsignarRole/${id}`,roles)
        .then(response =>{

             dispatch({
                type : "ACTUALIZAR_USUARIO",
                nuevoUsuario : response.data,
                autenticado : true
            });

            resolve(response);
            
        }).catch(error=>{
            reject(error.response);
        });
    });
};

export const obtenerUsuario = (id)=>{
    return new Promise((resolve,reject) => {
        HttpCliente.get(`/api/Usuario/obtenerUsuario/${id}`)
        .then(response => {
            resolve(response);
        }).catch(error=>{
            reject(error.response);
        });
    });
};