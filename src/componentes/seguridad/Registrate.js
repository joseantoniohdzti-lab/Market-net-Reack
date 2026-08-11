import React, { useState } from "react";
import useStyles from "../../theme/useStyle";
import { Avatar, Button, Card, Container, Grid, Icon, TextField, Typography } from "@material-ui/core";
import {Link} from 'react-router-dom';
import { RegistrarUsuarios } from "../../actions/UsuarioAction";
import { useStateValue } from "../../Contexto/store";

const clearUsuario = {

        nombre : "",
        apellido : "",
        email : "",
        password : "",
        userName : ""
}

const Registro = (props)=>{
    
    const [{sesionUsuario},dispatch] = useStateValue();
    
    const claseCss =  useStyles();

    const [usuario,setUsuario] = useState({
        nombre : "",
        apellido : "",
        email : "",
        password : "",
        userName : ""
    });

    const handleChange = (e) =>{
        const {name,value} = e.target;
        setUsuario(prev =>({
            ...prev,
            [name] : value
        }) );
    };

    const GurdarUsuario = () =>{
        // console.log("Mi Usuario es : ", usuario);
        RegistrarUsuarios(usuario,dispatch).then(response => {
            window.localStorage.setItem('token',response.data.token);
            props.history.push("/");
        });
        
        setUsuario(clearUsuario);
    };

    const HtmlRegistro = (
        <Container className={claseCss.containermt}>
            <Grid container justifyContent="center" >
                <Grid item lg={6} md={8}>
                    <Card align="center" className={claseCss.card}>
                         <Avatar className ={claseCss.avatar}>
                            <Icon className={claseCss.icon}>
                                person_add
                            </Icon>
                        </Avatar>
                        <Typography variant="h5" color="primary">Registro Usuario</Typography>
                        <form className={claseCss.form} onSubmit={(e)=> e.preventDefault()} >
                            <Grid container spacing={2}>
                                <Grid item xs={12} md={6} className={claseCss.gridmb}  >
                                    <TextField
                                     variant="outlined"
                                     label = "Nombre"
                                     type="text"
                                     fullWidth
                                     name="nombre"
                                     value={usuario.nombre}
                                     onChange={handleChange}
                                    />
                                </Grid>
                                 <Grid item xs={12} md={6} className={claseCss.gridmb} >
                                    <TextField
                                     variant="outlined"
                                     label = "apellido"
                                     type="text"
                                     fullWidth
                                     name="apellido"
                                     value={usuario.apellido}
                                     onChange={handleChange}
                                    />
                                </Grid>
                                 <Grid item xs={12} md={12} className={claseCss.gridmb} >
                                    <TextField
                                     variant="outlined"
                                     label = "Email"
                                     type="email"
                                     fullWidth
                                     name="email"
                                     value={usuario.email}
                                     onChange={handleChange}
                                    />
                                </Grid>
                                  <Grid item xs={12} md={12} className={claseCss.gridmb} >
                                    <TextField
                                     variant="outlined"
                                     label = "Contraseña"
                                     type="password"
                                     fullWidth
                                     name="password"
                                     value={usuario.password}
                                     onChange={handleChange}
                                    />
                                </Grid>

                                   <Grid item xs={12} md={12} className={claseCss.gridmb} >
                                    <TextField
                                     variant="outlined"
                                     label = "UserName"
                                     type="text"
                                     fullWidth
                                     name="userName"
                                     value={usuario.userName}
                                     onChange={handleChange}
                                    />
                                </Grid>
                                   <Grid item xs={12} className={claseCss.gridmb}>
                                    <Button 
                                    variant="contained"
                                    fullWidth
                                    color="primary"
                                    className={claseCss.botonIngresar}
                                    onClick={GurdarUsuario}
                                    type="submit">
                                    Registrar
                                    </Button>
                                </Grid> 
                            </Grid>
                           
                            <Link to="/Login" variant="body1" className={claseCss.link}>
                                ¿Ya tienes una Cuenta?, Ingresar
                            </Link>
                          
                        </form>
                    </Card>
                </Grid>
            </Grid>
        </Container>
    );

    return  HtmlRegistro;
};


export default Registro;