
import React, { useState } from "react";
import useStyles from "../../../theme/useStyle";
import { Avatar, Button, Icon, ListItemIcon, ListItemText, Menu, MenuItem } from "@material-ui/core";
import { useStateValue } from "../../../Contexto/store";
import { Link, withRouter } from "react-router-dom/cjs/react-router-dom.min";

const MenuCliente = (props) => {

    const [{sesionUsuario},dispatch] = useStateValue();

    const clasesCss = useStyles();

    const [anchorEl, setAnchorEl] = useState(null);

    const handleClose = ()=>{
        setAnchorEl(null);
    };

    const cerraSesion = (e)=>{

        e.preventDefault();
        localStorage.removeItem("token");

        dispatch({
            type : "SALIR_SESION",
            nuevoUsuario : null,
            autenticado : false
        });

        props.history.push("/login");
    }

    const handleOpen = (e) => {
        setAnchorEl(e.currentTarget);
    };

    const html = (
        <>
        <Button color="inherit" className={clasesCss.btnIcon} > 
            <Link className={clasesCss.linkAppBarDesk} to="/carrito" >
                <Icon className={clasesCss.mr}>shopping_cart</Icon>
                 Mis Pedidos
            </Link>
        </Button>

        <div>
             <Button color="inherit" className={clasesCss.btnIcon} onClick={handleOpen} >
                <div className={clasesCss.linkAppBarDesk}>
                    <Avatar 
                        alt="mi imagne" 
                        className={clasesCss.avatarPerfilAppBar} 
                        src="/Imagenes/istockphoto-2101241739-612x612.jpg" 
                    /> 
                    {sesionUsuario ? (
                        sesionUsuario.autenticado 
                            ? sesionUsuario.usuario.nombre + " " + sesionUsuario.usuario.apellido 
                            : "no esta en session"
                    ) : null}
                    <Icon>keyboard_arrow_down</Icon>
                </div>
             </Button>

             <Menu 
                elevation={2} 
                anchorEl={anchorEl} 
                getContentAnchorEl={null} 
                anchorOrigin={{vertical:"bottom",horizontal :"center"}}
                transformOrigin={{
                    vertical:"top",horizontal :"center"
                }}
                keepMounted
                open = {Boolean(anchorEl)}
                onClose={handleClose}
              >
                <MenuItem 
                    className={clasesCss.listItem} 
                    onClick={handleClose}
                >
                    <Link className={clasesCss.linkAppBarMobil} to="/perfil">
                        <ListItemIcon className={clasesCss.listItemIcon} >
                            <Icon>person</Icon>
                        </ListItemIcon>
                        <ListItemText>
                            Mi Perfil
                        </ListItemText>
                    </Link>
                </MenuItem>

                <MenuItem 
                    className={clasesCss.listItem} 
                    onClick={cerraSesion}
                >
                    <Link className={clasesCss.linkAppBarMobil} to="/perfil">
                        <ListItemIcon className={clasesCss.listItemIcon} >
                            <Icon>exit_to_app</Icon>
                        </ListItemIcon>
                        <ListItemText>
                            Cerra Session
                        </ListItemText>
                    </Link>
                </MenuItem>
              </Menu>
        </div>
    </>
    );

    return html;
};

export default withRouter(MenuCliente);
