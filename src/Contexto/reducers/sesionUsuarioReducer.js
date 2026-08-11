
export const initialStateUsuario = {
    usuario : {
        id :"",
        nombre :"",
        apellido : "",
        email : "",
        userName :"",
        imagen : ""
    },
    autenticado : false
}

const sessionUsuarioReducer = (state = initialStateUsuario, action) => {

    switch (action.type) {

        case "INICIAR_SESION":
            return {
                ...state,
                usuario: action.sesion,
                autenticado: action.autenticado
            };

        case "SALIR_SESION":
            return {
                ...state,
                usuario: action.nuevoUsuario,
                autenticado: action.autenticado
            };

        case "ACTUALIZAR_USUARIO":
            return {
                ...state,
                usuario: action.nuevoUsuario,
                autenticado: action.autenticado
            };

        default:
            return state;
    }
};

export default sessionUsuarioReducer;