import React from "react";
import useStyles from "../../../theme/useStyle";
import { Icon, ListItem, ListItemIcon, ListItemText } from "@material-ui/core";
import { Link } from "react-router-dom/cjs/react-router-dom.min";

const MenuMovilPublico = (props) =>{

    const claseCss = useStyles();

    

    return (
        <>
            <ListItem button onClick={props.clickHandler} className={claseCss.listItem}>
                 <Link to="/Login" className={claseCss.linkAppBarMobil}>
                    <ListItemIcon className={claseCss.listItemIcon}>
                         <Icon>person</Icon>
                    </ListItemIcon>
                    <ListItemText> Login</ListItemText>
                </Link>
            </ListItem>
            <ListItem button onClick={props.clickHandler} className={claseCss.listItem}>
                 <Link to="/carritoCompras" className={claseCss.linkAppBarMobil}>
                    <ListItemIcon className={claseCss.listItemIcon}>
                         <Icon>shopping_cart</Icon>
                    </ListItemIcon>
                    <ListItemText> Mis Pedidos</ListItemText>
                </Link>
            </ListItem>
        </>
    );
};

export default MenuMovilPublico;