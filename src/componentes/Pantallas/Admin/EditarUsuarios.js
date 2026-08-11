import React, { useEffect, useState } from "react";
import useStyles from "../../../theme/useStyle";
import { Button, Checkbox, Container, FormControl, FormControlLabel, Grid, TextField, Typography } from "@material-ui/core";
import { useStateValue } from "../../../Contexto/store";
import { ActualizarRol, obtenerUsuario } from "../../../actions/UsuarioAction";
import { withRouter } from "react-router-dom/cjs/react-router-dom.min";

const EditarUsuario = (props) =>{

   const claseCss = useStyles();

   const [,dispatch] = useStateValue();

   const [usuario, setUsuario] = useState({
        nombre : "",
        apellido :"",
        email : ""
   }); 

//    const [role,setRoles] = useState({
//         name :"",
//         status : false
//    });
 
   const [admin,setAdmin] = useState(false);

   const handleChange = (e) =>{

        setAdmin(e.target.checked);

        // const {name,value} = e.target;

        // setRoles(prev => ({
        //     ...prev,
        //     [name] : value
        // }));

   };

 

useEffect(()=>{

      const getUsuario = async () =>{
            const id = props.match.params.id;
            const response = await obtenerUsuario(id);
        
            setAdmin(response.data.admin);

            setUsuario({
            nombre : response.data.nombre,
            email : response.data.email
            });

        }

        getUsuario();

},[]);


   const ActualizarRole =  (e)=>{

        e.preventDefault();

        const id = props.match.params.id;

        const role = {
            name : "Admin",
            status : admin
        };

         ActualizarRol(id,role,dispatch).then(response =>{
            if(response.status === 200){

                dispatch({
                    type : "OPEN_SNACKBAR",
                    openMensaje : {
                                    open :true,
                                    mensaje : "Usuario se Actualizo Correctamente."
                            }
                });

                props.history.push(`/admin/usuarios`);

            }else{
                    dispatch({
                    type : "OPEN_SNACKBAR",
                    openMensaje : {
                                    open :true,
                                    mensaje : "No se Pudo Actualizar el Usuario."
                            }
                    });
            } 
         });


   };

   const html = (
      <Container className={claseCss.containermt}>
        <Grid container spacing={2} className={claseCss.gridmb} justifyContent="center">
            <Grid item lg={6} xs={12} md={8}>
                <Typography variant="h4" className={claseCss.textTitulo}>Editar Usuario</Typography>
                <form className={claseCss.form} onSubmit={(e) => e.preventDefault()} >
                    <TextField label="Nombre" variant="filled" fullWidth value={usuario.nombre} disabled className={claseCss.gridmb}></TextField>
                    <TextField label="Correo" variant="filled" fullWidth value={usuario.email} disabled ></TextField>
                    <FormControl className={claseCss.checkBox}>
                        <FormControlLabel control={<Checkbox color="primary" label="Es Administrador" checked={admin} onChange={handleChange}>Es Administrador</Checkbox>}></FormControlLabel>
                    </FormControl>
                    <Button variant="contained" color="primary"  onClick={ActualizarRole}>
                        Actualizar
                    </Button>
                </form>
            </Grid>
        </Grid>
      </Container>
   );

   return html;
};

export default withRouter(EditarUsuario);