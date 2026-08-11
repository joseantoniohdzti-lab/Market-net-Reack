import React, { useState } from "react";
import useStyles from "../../../theme/useStyle";
import { Avatar, Collapse, Divider, Icon, List, ListItem, ListItemIcon, ListItemText } from "@material-ui/core";
import { Link,withRouter } from "react-router-dom/cjs/react-router-dom.min";
import { useStateValue } from "../../../Contexto/store";

const MenuMovil = (props)=>{
    const claseCss = useStyles();

    const [{sesionUsuario},dispatch] = useStateValue();
    const [openCliente,setOpenCliente] = useState(false);
    const [openAdmin,setOpenAdmin] = useState(false);

    const handleClickCliente = ()=>{
        setOpenCliente((prevt) => !prevt );
    };

       const handleClickAdmin = ()=>{
        setOpenAdmin((prevt) => !prevt );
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

    const html = (
        <>
            <ListItem button className={claseCss.listItem} onClick={handleClickCliente}>
                <div className={claseCss.linkAppBarMobil}>
                    <Avatar alt="mi Imagen" className={claseCss.avatarPerfilAppBar} src="/Imagenes/istockphoto-2101241739-612x612.jpg"></Avatar>
                    <ListItemText>{sesionUsuario.usuario.nombre}</ListItemText>
                    <Icon>keyboard_arrow_down</Icon>
                </div>
            </ListItem>
            <Collapse component="li" in={openCliente} timeout="auto" unmountOnExit >
                <List disablePadding>
                    <ListItem button className={claseCss.listSubItem} onClick= {props.clickHandler}>
                        <Link className = {claseCss.linkAppBarMobil} to="/prefil">
                            <ListItemIcon className={claseCss.listItemIcon}> 
                                <Icon>person</Icon>
                            </ListItemIcon>
                            <ListItemText>Mi Perfil</ListItemText>
                        </Link>
                    </ListItem>
                     <ListItem button className={claseCss.listSubItem}onClick= {props.clickHandler}>
                        <Link className = {claseCss.linkAppBarMobil} to="/">
                            <ListItemIcon className={claseCss.listItemIcon}> 
                                <Icon>exit_to_app</Icon>
                            </ListItemIcon>
                            <ListItem button onClick={cerraSesion}>
                            <ListItemText>Cerra Session</ListItemText>
                            </ListItem>
                        </Link>
                    </ListItem>
                    <Divider/>
                </List>
            </Collapse>
            {/*Admin */}
            <ListItem button className={claseCss.listItem} onClick={handleClickAdmin}>
                <div className={claseCss.linkAppBarMobil}>
                   <listItemIcon claseCss={claseCss.listItemIcon}>
                     <Icon>admin_panel_settings</Icon>
                   </listItemIcon>
                   <ListItemText>Admin</ListItemText>
                   <Icon>keyboard_arrow_down</Icon>
                </div>
            </ListItem>
            <Collapse component="li" in={openAdmin} timeout="auto" unmountOnExit >
                <List disablePadding>
                    <ListItem button className={claseCss.listSubItem} onClick= {props.clickHandler}>
                        <Link className = {claseCss.linkAppBarMobil} to="/admin/Usuarios">
                            <ListItemIcon className={claseCss.listItemIcon}> 
                                <Icon>group</Icon>
                            </ListItemIcon>
                            <ListItemText>Usuarios</ListItemText>
                        </Link>
                    </ListItem>
                     <ListItem button className={claseCss.listSubItem}onClick= {props.clickHandler}>
                        <Link className = {claseCss.linkAppBarMobil} to="/admin/listaProductos">
                            <ListItemIcon className={claseCss.listItemIcon}> 
                                <Icon>storefront</Icon>
                            </ListItemIcon>
                            <ListItemText>Productos</ListItemText>
                        </Link>
                    </ListItem>
                     <ListItem button className={claseCss.listSubItem}onClick= {props.clickHandler}>
                        <Link className = {claseCss.linkAppBarMobil} to="/admin/listaPedidos">
                            <ListItemIcon className={claseCss.listItemIcon}> 
                                <Icon>shopping_cart</Icon>
                            </ListItemIcon>
                            <ListItemText>Pedidos</ListItemText>
                        </Link>
                    </ListItem>
                    <Divider/>
                </List>
            </Collapse>
            {/*Fin Admin */}
             <ListItem button className={claseCss.listSubItem} onClick= {props.clickHandler}>
                        <Link className = {claseCss.linkAppBarMobil} to="/carrito">
                            <ListItemIcon className={claseCss.listItemIcon}> 
                                <Icon>shopping_cart</Icon>
                            </ListItemIcon>
                            <ListItemText>Mis Pedidos</ListItemText>
                        </Link>
            </ListItem>
        </>
    );

    return html;
};

export default withRouter( MenuMovil);