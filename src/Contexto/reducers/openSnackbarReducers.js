export const initialStateMensajes = {
    open : false,
    mensaje : ""
};

const openSnackbarReucer =(state= initialStateMensajes,action)=> {

    switch(action.type){
        case "OPEN_SNACKBAR" : 
        return {
            ...state,
            open : action.openMensaje.open,
            mensaje : action.openMensaje.mensaje
        };
        default : 
        return state;
    }
};

export default openSnackbarReucer;