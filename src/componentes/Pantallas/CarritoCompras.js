import {  Button, CardMedia, Container, Divider, Grid, Icon, IconButton, MenuItem, Paper, Table, TableBody, TableCell, TableContainer, TableRow, TextField, Typography } from "@material-ui/core";
import React from "react";
import useStyles from "../../theme/useStyle";
import { productoArray } from "../Data/prueba";
import { useStateValue } from "../../Contexto/store";

const CarritoCompras = (props) =>{

const [{sesionCarrito}, dispatch] = useStateValue();

console.log(sesionCarrito); 

const  miArray = sesionCarrito ? sesionCarrito.items : [];

let suma = 0;

miArray.forEach(prod =>{
    suma += prod.precio
});

const relizarCompra = () =>{

     props.history.push("/procesoCompras");   

};  

const claseCss = useStyles();

    const html = (
        <Container className={claseCss.containermt}>
            <Typography variant="h4" className={claseCss.textTitulo}>Carrito De Compras</Typography>
            <Grid container spacing={2} className={claseCss.gridmb}>
                <Grid item lg={8} md={6} sm={6} xs={12} className="">

                    <TableContainer>
                        <Table>
                            <TableBody>

                                {sesionCarrito.items.map(item => (
                                        <TableRow key={item.id}>
                                            <TableCell>
                                                <CardMedia className={claseCss.imgProductoCC}  image="/Imagenes/istockphoto-2101241739-612x612.jpg" title={item.producto}>
                                                </CardMedia>
                                            </TableCell>
                                            <TableCell>
                                                <Typography className={claseCss.textDetalle}>
                                                    {item.titulo}
                                                </Typography>
                                            </TableCell>
                                            <TableCell>
                                                 <Typography className={claseCss.textDetalle}>
                                                    ${item.precio}
                                                </Typography>
                                            </TableCell>
                                            <TableCell>
                                                <Typography className={claseCss.textDetalle}>
                                                    ${item.cantidad}
                                                </Typography>
                                            </TableCell>
                                            <TableCell>
                                                <IconButton>
                                                    <Icon>delete</Icon>
                                                </IconButton>
                                            </TableCell>

                                    </TableRow>
                                ))}

                                
                            </TableBody>
                        </Table>
                    </TableContainer>

                </Grid>
                <Grid item lg={3} md={4} sm={6} xs={12} >
                    <Paper variant="outlined" square className={claseCss.paperPadding}>
                        <Typography variant="h6" className={claseCss.textTitulo}>
                            SubTotal ({sesionCarrito.items.length}) productos
                        </Typography>
                        <Typography  className={claseCss.textTitulo}>
                           ${suma}
                        </Typography>
                        <Divider className={claseCss.gridmb}/>
                        <Button variant="contained" color="primary" size="large" onClick={()=> relizarCompra()}
                        >Realizar Compra</Button>   
                       
                    </Paper>
                </Grid>
            </Grid>
        </Container>
    );

    return html;
};

export default CarritoCompras;