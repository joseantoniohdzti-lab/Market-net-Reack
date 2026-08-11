import openSnackbarReucer from "./openSnackbarReducers";
import sesionCarritoComprasReducers from "./sesionCarritoCompraReducer";
import sessionUsuarioReducer from "./sesionUsuarioReducer";

export const mainReducer = ({sesionUsuario,sesionCarrito,sModalMensaje},action) =>{

    return {
        sesionUsuario :sessionUsuarioReducer(sesionUsuario,action),
        sesionCarrito : sesionCarritoComprasReducers(sesionCarrito,action),
        sModalMensaje : openSnackbarReucer(sModalMensaje,action)
    };

}