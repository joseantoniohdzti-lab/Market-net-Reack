import React, { useEffect, useState } from "react";
import useStyles from "../../../theme/useStyle";
import { Button, Container, Grid, Icon, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@material-ui/core";
import { productoArray } from "../../Data/prueba";
import { getProductos } from "../../../actions/ProductoActions";
import { Pagination } from "@material-ui/lab";

const ListaProductos = (props) =>{
    const claseCss = useStyles();
    // const productos = productoArray;

    const [requestProductos, setRequestProductos] = useState({
        pageIndex : 1,
        pageSize  : 20,
        search : ""
    });

    const [paginadorProductos,setPaginadorProductos] = useState({
        count : 0,
        pageIndex : 1,
        pageSize  : 1,
        pageCount : 1,
        data: [] 
    });

    const handlechage = (event,value) => {
        setRequestProductos((anterior)=>({
            ...anterior,
            pageIndex : value
        }));
    }


    useEffect(()=>{
       
        const getListaProductos = async ()=>{

        const response = await getProductos(requestProductos);

            setPaginadorProductos({
                ...response.data,
                pageIndex: response.data.pageIndex || 1,
                pageCount: response.data.pageCount || 1,
                data: response.data.data || []
            });
        };


        getListaProductos();
    },[requestProductos]);

    const AgregarProductos = () =>{
        props.history.push("/admin/addProducto");
    };

    const EditaProducto = (id) =>{
        props.history.push("/admin/editarProducto/"+ id);
    }

    const  html = (
        <Container className={claseCss.containermt}>
            <Grid container>
                <Grid item xs={12} lg ={6} sm={6}>
                    <Typography variant="h4" className={claseCss.textTitulo}>Productos</Typography>
                </Grid>
                <Grid item xs={12} lg ={6} sm={6}>
                    <Button variant="contained" color="inherit" className={claseCss.btnAgregar} onClick={AgregarProductos}>
                        <Icon>add</Icon>
                        Agregar Producto
                    </Button>
                </Grid>
            </Grid>

            <TableContainer>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>NOMBRE</TableCell>
                            <TableCell>PRECIO</TableCell>
                            <TableCell>MARCA</TableCell>
                            <TableCell>ACCIONES</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {paginadorProductos.data.map((producto) => (
                            <TableRow key = {producto.id}>
                                <TableCell>{producto.id}</TableCell>
                                <TableCell>{producto.titulo}</TableCell>
                                <TableCell>{producto.precio}</TableCell>
                                <TableCell>{producto.marcaNombre}</TableCell>
                                <TableCell>
                                    <Button variant="contained" color="primary" onClick={() => EditaProducto(producto.id)}>
                                        <Icon>edit</Icon>
                                    </Button>
                                    <Button variant="contained" color="secondary">
                                        <Icon>delete</Icon>
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
            <Pagination
                    count={paginadorProductos.pageCount || 1} 
                    page={paginadorProductos.pageIndex || 1} 
                    onChange={handlechage}
            
            />
        </Container>
    );

    return html;
};

export default ListaProductos;