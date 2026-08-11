import React, { useEffect, useState } from "react";
import { Snackbar, ThemeProvider } from "@material-ui/core";
import theme from "./theme/them";
import Registro from "./componentes/seguridad/Registrate";
import MenuAppBar from "./componentes/navegacion/MenuAppBar";
import {BrowserRouter as Router, Switch, Route} from 'react-router-dom'
import Login from "./componentes/seguridad/login";
// import Libro from "./componentes/Pantallas/Libro";
import Productos from "./componentes/Pantallas/Productos";
import DetalleProducto from "./componentes/Pantallas/DetalleProducto";
import CarritoCompras from "./componentes/Pantallas/CarritoCompras";
import ProcesoCompras from "./componentes/Pantallas/ProcesoCompra";
import OrdenCompra from "./componentes/Pantallas/OrdenCompra";
import Perfil from "./componentes/seguridad/Perfil";
import Usuarios from "./componentes/Pantallas/Admin/Usuarios";
import EditarUsuario from "./componentes/Pantallas/Admin/EditarUsuarios";
import ListaProductos from "./componentes/Pantallas/Admin/ListaProductos";
import AgregarProducto from "./componentes/Pantallas/Admin/AgregarProducto";
import EditarProducto from "./componentes/Pantallas/Admin/EditarProducto";
import ListaPedidos from "./componentes/Pantallas/Admin/listaPedido";
import { GetUsuario } from "./actions/LoginAction";
import { getCarritoCompras} from "./actions/CarritoCompraAction";
import { useStateValue } from "./Contexto/store";
import {v4 as uuid4} from "uuid";

function App() {

  const [{sesionUsuario,sModalMensaje},dispatch] = useStateValue();  

  const [ServidorRespuesta, setServidorRespuesta] = useState(false);



  useEffect(() =>{

    const cargarDatos = async () => {

    let carritoCompraId = window.localStorage.getItem("carrito");

    if (!carritoCompraId) {
      carritoCompraId = uuid4();
      window.localStorage.setItem("carrito", carritoCompraId);
    }

    if (!ServidorRespuesta) {

      
      await GetUsuario(dispatch);
      await getCarritoCompras(dispatch, carritoCompraId);

      setServidorRespuesta(true);
    }
    };


    cargarDatos();

  },[ServidorRespuesta]);

  return (
    <ThemeProvider  theme={theme  } >
      <Snackbar
        anchorOrigin={{vertical : "bottom", horizontal:"center"}}
        open = {sModalMensaje ? sModalMensaje.open : false}
        autoHideDuration={3000}
        ContentProps={{"aria-describedby" : "message-id"}}
        message={
          <span id="message-id">
            {sModalMensaje ? sModalMensaje.mensaje : ""}
          </span>
        }

        onClose={()=>{
          dispatch({
            type : "OPEN_SNACKBAR",
            openMensaje : {
              open :false,
              mensaje : ""
            }
          });

        }}
      >

      </Snackbar>
      <Router>
        <MenuAppBar/>
        <Switch>
          <Route exact path="/Login" component={Login} />
          <Route exact path="/Registro" component={Registro} />
          <Route exact path="/detalleProducto/:id" component={DetalleProducto}/>
          <Route exact path="/carritoCompras" component={CarritoCompras}/>
          <Route exact path="/procesoCompras" component={ProcesoCompras}/>
          <Route exact path="/ordenCompra/:id" component={OrdenCompra}/>
          <Route exact path="/perfil" component={Perfil}/>
          <Route exact path="/admin/usuarios" component={Usuarios}/>
          <Route exact path="/admin/usuarios/:id" component={EditarUsuario}/>
          <Route exact path="/admin/listaProductos" component={ListaProductos}/>
          <Route exact path="/admin/addProducto" component={AgregarProducto}/>
          <Route exact path="/admin/editarProducto/:id" component={EditarProducto}/>
          <Route exact path="/admin/listaPedidos" component={ListaPedidos}/>
          <Route exact path="/" component={Productos} />
        </Switch>
      </Router>
    </ ThemeProvider>
  


  );
}

export default App;
