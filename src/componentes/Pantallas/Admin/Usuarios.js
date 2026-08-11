import { Container, Icon, IconButton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@material-ui/core";
import React, { useEffect, useState } from "react";
import useStyles from "../../../theme/useStyle";
import { arrayUsuarios } from "../../Data/dataUsuarios";
import { listadoUsuarios } from "../../../actions/UsuarioAction";
import { Pagination } from "@material-ui/lab";

const Usuarios = (props) =>{

    const claseCss = useStyles();

     const [requestUsuario,setRequestUsuario] = useState({
            pageIndex : 1,
            pageSize : 2,
            search : ""
        });

    const [ususariosArray, SetUsuariosArray] = useState(
    {
     cantidaElementos: 0,
     pageNumber: 0,
     pageSize: 0,
     data: [],
     pageCount: 0
    });

    const editaUsuario = (id) =>{
        props.history.push("/admin/usuarios/"+id);
    };


    const paginador  = (event,value) =>{
       setRequestUsuario((anterior) => ({
         ...anterior,
         pageIndex : value,

       }))
    }

    useEffect(()=>{
        const obtenerUsuariosLista = async () =>{
          
            listadoUsuarios(requestUsuario).then(response =>{
           
                SetUsuariosArray(response.data);
            }).catch(error =>{
                 console.log(error.response);
            });
             
        }

         obtenerUsuariosLista();

    },[requestUsuario]);

    const html = (
        <Container className={claseCss.containermt}>
            <Typography className={claseCss.textTitulo} variant="h4">Usuarios</Typography>
           
                    <TableContainer>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell>ID</TableCell>
                                    <TableCell>Usuario</TableCell>
                                    <TableCell>Email</TableCell>
                                    <TableCell>Admin</TableCell>
                                    <TableCell>Acciones</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {ususariosArray.data.map((usuarioObj)=>(
                                    <TableRow key={usuarioObj.id} >
                                        <TableCell><Typography className={claseCss.textDetalle}>{usuarioObj.id}</Typography></TableCell>
                                        <TableCell><Typography className={claseCss.textDetalle}>{usuarioObj.nombre}</Typography></TableCell>
                                        <TableCell><Typography className={claseCss.textDetalle}>{usuarioObj.email}</Typography></TableCell>
                                        <TableCell><Icon className={claseCss.iconDelivered}>check</Icon></TableCell>
                                        <TableCell>
                                             <IconButton color="primary" onClick={()=>editaUsuario(usuarioObj.id)}>
                                                <Icon>edit</Icon>
                                            </IconButton>
                                            <IconButton color="secondary">
                                                <Icon>delete</Icon>
                                            </IconButton>
                                        </TableCell>
                                    </TableRow>
                                ))}
                                
                            </TableBody>
                        </Table>
                    </TableContainer>
                    <Pagination count={ususariosArray.pageCount} page={ususariosArray.pageNumber} onChange={paginador} ></Pagination>
          
        </Container>
    );

    return html;

};

export default Usuarios;