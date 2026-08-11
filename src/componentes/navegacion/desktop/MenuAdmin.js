import {  Button, Icon, ListItemIcon, ListItemText, Menu, MenuItem } from "@material-ui/core";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import useStyles from "../../../theme/useStyle";

const MenuAdmin = ()=>{
 const clasesCss = useStyles();

    const [anchorEl, setAnchorEl] = useState(null);

    const handleClose = ()=>{
        setAnchorEl(null);
    };

    const handleOpen = (e) => {
        setAnchorEl(e.currentTarget);
    };

    const html = (
        <>
            
            
                 <Button color="inherit" className={clasesCss.btnIcon} onClick={handleOpen} >
                    <div className={clasesCss.linkAppBarDesk}>
                       <Icon className={clasesCss.mr}>admin_panel_settings</Icon>
                        Administrador
                        <Icon>keyboard_arrow_down</Icon>
                    </div>
                 </Button>
                 <Menu elevation={2} anchorEl={anchorEl} 
                 getContentAnchorEl={null} 
                 anchorOrigin={{vertical:"bottom",horizontal :"center"}}
                 transformOrigin={{
                    vertical:"top",horizontal :"center"
                 }}
                 keepMounted
                 open = {Boolean(anchorEl)}
                 onClose={handleClose}
                  >
                    <MenuItem className={clasesCss.listItem} onClick= {handleClose} >
                        <Link className={clasesCss.linkAppBarMobil} to="/admin/Usuarios">
                            <ListItemIcon className={clasesCss.listItemIcon} >
                                <Icon>group</Icon>
                            </ListItemIcon>
                            <ListItemText>
                              Usuarios
                            </ListItemText>
                        </Link>
                    </MenuItem>
                     <MenuItem className={clasesCss.listItem} onClick= {handleClose} >
                        <Link className={clasesCss.linkAppBarMobil} to="/admin/listaProductos">
                            <ListItemIcon className={clasesCss.listItemIcon} >
                                <Icon>storefront</Icon>
                            </ListItemIcon>
                            <ListItemText>
                                Productos
                            </ListItemText>
                        </Link>
                    </MenuItem>
                     <MenuItem className={clasesCss.listItem} onClick= {handleClose} >
                        <Link className={clasesCss.linkAppBarMobil} to="/admin/listaPedidos">
                            <ListItemIcon className={clasesCss.listItemIcon} >
                                <Icon>shopping_cart</Icon>
                            </ListItemIcon>
                            <ListItemText>
                                Pedidos
                            </ListItemText>
                        </Link>
                    </MenuItem>
                  </Menu>
            
        </>
    );

    return html;
};

export default MenuAdmin ;