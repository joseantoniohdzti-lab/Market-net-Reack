import axios from  'axios';

const instancia  = axios.create({
    baseURL: process.env.REACT_APP_URL_BASE
});

instancia.cancelToken = axios.cancelToken;
instancia.isCancel = axios.isCancel;

export  const  getCarritoCompras  = (dispatch , id) =>{
     return new Promise ( (resolve ,reject) =>{
        instancia.get(`/api/CarritoCompras?carritoId=${id}`).then(response =>{

            dispatch({
                type : "CARRITO_SESSION",
                id : response.data.id,
                items :  response.data.items
            });

            resolve(response);

        }).catch(error =>{
           resolve(error.response); 
        });
        
     });
}


export  const setCarritoCompras = (dispatch,carritoCompra) => {
    return new Promise((resolve, reject) =>{
        instancia.post(`/api/CarritoCompras`,carritoCompra)
        .then(response => {
            
            dispatch ( {
                type : "CARRITO_SESSION",
                id : response.data.id,
                items :  response.data.items
            });

            resolve(response);

        }).catch(error =>{
            resolve(error.response);
        });
    });
}


export const addItem = (carrito, item,dispatch) =>{
    
    if(!carrito.items){
        carrito.items = [];
    }

    var  indice = carrito.items.findIndex( a => a.id === carrito.id);

    if(indice === -1){
        carrito.items.push(item)
    }else{
        carrito.items[indice].cantidad += item.cantidad;
    }

   return setCarritoCompras(dispatch,carrito);

}