import { Avatar, Button, Card, Container, Grid, Icon, TextField, Typography } from "@material-ui/core";
import React, { useState } from "react";
import useStyles from "../../theme/useStyle";
import {Link} from 'react-router-dom' ;
import { Ingresar } from "../../actions/LoginAction";
import { useStateValue } from "../../Contexto/store";


const Login = (props) =>{

    const [{sesionUsuario},dispatch] = useStateValue();
    
    const classes = useStyles();

    const  [usuario,setUsuario] = useState({
        email : "",
        password :""
    });


    const clearLogin ={
        email :"",
        password : ""
    };

    const handleChange = (e) => {
        const {name,value} = e.target;

        setUsuario(prev =>({
            ...prev,
            [name] : value
         }));
    };

    const loginUsuario = () =>{
        Ingresar(usuario,dispatch).then(response => {
            if(response.status === 200){
                window.localStorage.setItem("token",response.data.token);
                props.history.push("/");
            }else{
                dispatch({
                    type : "OPEN_SNACKBAR",
                    openMensaje : {
                                    open :true,
                                    mensaje : "El password o el email son incorrectos"
                            }
                });
            }
        });
        
        setUsuario(clearLogin);
    }

    return (
        <Container className={classes.containermt}>
             <Grid container justifyContent="center" >
                <Grid item lg={5} md={6}>
                    <Card align="center" className={classes.card} >
                        <Avatar className ={classes.avatar}>
                            <Icon className={classes.icon}>
                                person
                            </Icon>
                        </Avatar>
                        <Typography variant="h5" color="primary">Ingrese Usuario</Typography>
                        <form className={classes.form}>
                            <Grid container spacing={2} className={classes.gridmb}>
                                  <Grid item xs={12}>
                                        <TextField
                                            label="Email"
                                            variant="outlined"
                                            fullWidth
                                            type="email"
                                            name = "email"
                                            value={usuario.email}
                                            onChange={handleChange}
                                        />
                                  </Grid>
                                   <Grid item xs={12} className={classes.gridmb}>
                                        <TextField
                                            label="Contraseña"
                                            variant="outlined"
                                            fullWidth
                                            type="password"
                                            name="password"
                                            value={usuario.password}
                                            onChange={handleChange}
                                        />
                                  </Grid>
                                   <Grid item xs={12} className={classes.gridmb}>
                                        <Button 
                                            variant="contained"
                                            fullWidth
                                            color="primary"
                                            className={classes.botonIngresar}
                                            onClick={loginUsuario}
                                        >
                                            Ingresar
                                        </Button>
                                  </Grid>  

                            </Grid>

                            <Link to="/Registro"  variant="body1" className={classes.link} >
                            ¿No Tienes cuenta?, Registrate
                            </Link>
                        </form>
                    </Card>
                </Grid>
             </Grid>
        </Container>
    );
};

export default Login;