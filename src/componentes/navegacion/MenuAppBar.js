import { AppBar, Container, Drawer, Icon, IconButton, List, Toolbar, Typography } from "@material-ui/core";
import React from "react";
import useStyles from "../../theme/useStyle";
import { Link } from 'react-router-dom';
import MenuCliente from "./desktop/MenuCliente";
import MenuAdmin from "./desktop/MenuAdmin";
import MenuMovil from "./movil/MenuMovil";
// import MenuMovilPublico from "./movil/MenuMovilPublico";

const MenuAppBar = () => {

const claseCss = useStyles();
const [open,setOpen] = React.useState(false);

const openToggle = ()=>{
    setOpen(true);
}

const CloseToggle = ()=>{
    setOpen(false);
}

    const html = (
        <div>
            <AppBar position="static" className={claseCss.appBar}>
                <Container>
                    <Toolbar>
                        <div className={claseCss.SecctionMovil}>
                            <IconButton color="inherit" onClick={openToggle}>
                                <Icon fontSize="large">
                                    menu
                                </Icon>
                            </IconButton>
                        </div>

                        <Drawer 
                         open={open}
                         onClose={CloseToggle}
                        >
                            <div className={claseCss.listMenu}>
                                <List>
                                    {/* <MenuMovilPublico clickHandler ={CloseToggle} ></MenuMovilPublico> */}
                                    <MenuMovil clickHandler={CloseToggle}></MenuMovil>
                                </List>
                            </div>
                        </Drawer>

                        <div className={claseCss.grow}>
                            <Link to="/"
                                color="inherit" 
                                underline="none" 
                                className={claseCss.linkAppBarLogo}
                            >
                                <Icon fontSize="large" className={claseCss.mr}>
                                    store
                                </Icon>

                                <Typography variant="h5">
                                    Shop
                                </Typography>

                            </Link>
                        </div>

                        <div className={claseCss.SecctionDesktop}>
                            {/* <MenuMovilPublico></MenuMovilPublico> */}
                            <MenuCliente></MenuCliente> 
                            <MenuAdmin></MenuAdmin>
                        </div>

                    </Toolbar>
                </Container>
            </AppBar>
        </div>
    );

    return html;
};

export default MenuAppBar;