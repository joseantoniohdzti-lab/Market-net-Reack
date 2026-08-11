import { initialStateMensajes } from "./reducers/openSnackbarReducers";
import { initialStateCarrito } from "./reducers/sesionCarritoCompraReducer";
import { initialStateUsuario } from "./reducers/sesionUsuarioReducer";


export const initialState = {

    sesionCarrito: initialStateCarrito,
    sesionUsuario: initialStateUsuario,
    sModalMensaje : initialStateMensajes

};