import axios from 'axios';
import HttpCliente from "../Servicios/HttpCliente";
import { uploadImage } from '../Firebase';


const instancia = axios.create({
    baseURL: process.env.REACT_APP_URL_BASE
});

instancia.CancelToken = axios.CancelToken;
instancia.isCancel = axios.isCancel;


export const getProductos = (request) =>{
    return new Promise((resolve,eject)=>{
        instancia.get(`/api/Producto?pageNumber=${request.pageIndex}&pageSize=${request.pageSize}&Search=${request.search}`).then(response =>{
            resolve(response);
        });
    });
};

export const getProducto = id =>{
    return new Promise ((resolve, reject) =>{
        instancia.get(`/api/Producto/${id}`)
        .then(response =>{
            resolve(response);
        }).catch(error=>{
            resolve(error.response);
        })
    });
};

export  const CrearProducto = (producto) =>{

    // const url = await uploadImage(producto.file);

    producto.imagen = "/prueba/imagenes";

    return new Promise ((resolve, reject) =>{
       HttpCliente.post(`/api/Producto`,producto).then(response =>{
        console.log(response.data);
        resolve(response);

       }).catch(error => {
            resolve(error.response);
       });
    });
};


 export const  ActualizarProducto = async (id, producto)=>{

    if(producto.file){
            const url = await uploadImage(producto.file);
            producto.imagen = url;
    }

    
    return new Promise((resolve,reject) => {

       
        HttpCliente.put(`/api/Producto/${id}`,producto).then(response =>{

            resolve(response);
        }).catch(error =>{
            resolve(error.response);
        });


    });
}