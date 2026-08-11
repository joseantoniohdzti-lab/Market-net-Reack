export const initialStateCarrito = {
    id: "",
    items: []
};

const sesionCarritoComprasReducers = (state = initialStateCarrito, action) => {

    switch (action.type) {

        case "CARRITO_SESSION":
            return {
                ...state,
                id: action.id,
                items: action.items
            };

        default:
            return state;
    }
};

export default sesionCarritoComprasReducers;


