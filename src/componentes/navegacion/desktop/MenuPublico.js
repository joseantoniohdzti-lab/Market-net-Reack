import { Button, Icon } from "@material-ui/core";
import React from "react";
import useStyles from "../../../theme/useStyle";
import { Link } from "react-router-dom/cjs/react-router-dom.min";

const MenuPublico = () =>{

    const claseCss = useStyles();

    return (
        <>  
            <Button color="inherit" className={claseCss.btnIcon}>
                                <Link to="/Login"
                                   
                                    className={claseCss.linkAppBarDesk}
                                >
                                    <Icon className={claseCss.mr}>
                                        shopping_cart
                                    </Icon>
                                    Mis Pedidos
                                </Link>
            </Button>
            <Button color="inherit" className={claseCss.btnIcon}>
                                    <Link to="/carritoCompras"
                                    
                                    className={claseCss.linkAppBarDesk}
                                >
                                    <Icon className={claseCss.mr}>
                                        person
                                    </Icon>
                                    Perfil
                                </Link>
            </Button>
        </>
    );
};

export default MenuPublico;