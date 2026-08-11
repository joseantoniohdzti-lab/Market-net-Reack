import React from "react";
import useStyles from "../../theme/useStyle";
import { Button, CardMedia, Container, Divider, Grid, Paper, Table, TableBody, TableCell, TableContainer, TableRow, Typography } from "@material-ui/core";

const OrdenCompra = (props) =>{
    const claseCss = useStyles();
    const {id} = props.match.params;
    const mensajeEnvio = "No Entregado";
    const mensajePago = "Pagado en 2020-12-23";
    

    const html = (
        <Container className={claseCss.containermt}>
            <Typography variant="h5" className={claseCss.textTitulo}>Orden de Compra : {id.toUpperCase()} </Typography>
            <Grid container spacing={2} className={claseCss.paperPadding}>
                <Grid item md={8} xs={12} >
                        <Typography variant="h6" className={claseCss.textTitulo}>
                            Envio
                        </Typography>
                         <Typography variant="body2" className={claseCss.textEnvio}>
                            Nombres :Jose Antonio
                        </Typography>
                         <Typography variant="body2" className={claseCss.textEnvio}>
                            Email :  jharnadez@gmail.com
                        </Typography>
                        <Typography variant="body2" className={claseCss.textEnvio}>
                            Direccion : Calle 2, Cali, colombia
                        </Typography>
                        <div className={claseCss.alerNotDelivered}>
                            <Typography variant="body2" className={claseCss.textTitulo}>
                                {mensajeEnvio}
                            </Typography>
                        </div>

                        <Divider className={claseCss.divaider}/>
                          <Typography variant="h6" className={claseCss.textTitulo}>
                            Metodo de Pago
                        </Typography>
                        <Typography>
                            Metodo : Paypal
                        </Typography>
                        <div className={claseCss.alerDelivered}>
                            <Typography variant="body2" className={claseCss.textTitulo}>
                                {mensajePago}
                            </Typography>
                        </div>

                        <Divider className={claseCss.divaider}/>
                         <Typography variant="h6" className={claseCss.textTitulo}>
                            Productos
                        </Typography>
                        <TableContainer className={claseCss.gridmb}>
                            <Table>
                                <TableBody>
                                    <TableRow>
                                        <TableCell>
                                            <CardMedia className={claseCss.imgProductoPc}  image="/Imagenes/istockphoto-2101241739-612x612.jpg" title="Mi Producto">
                                            </CardMedia>
                                        </TableCell>
                                        <TableCell>
                                            <Typography>
                                                Abrigo nike moda 2020
                                            </Typography>
                                            
                                        </TableCell>
                                        <TableCell>
                                            <Typography>
                                                2 x $25.00 = $50.00
                                            </Typography>
                                        </TableCell>

                                    </TableRow>
                                </TableBody>
                            </Table>
                        </TableContainer>
                       
                    </Grid>
                     <Grid item md = {4} xs= {12}>
                        <TableContainer component={Paper}  square>
                            <Table>
                                <TableBody>
                                    <TableRow>
                                        <TableCell colSpan={2}>
                                            <Typography className={claseCss.textTitulo} variant="h6">Resumen del Pedido</Typography>
                                        </TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>
                                            <Typography className={claseCss.textTitulo}>Productos</Typography>
                                        </TableCell>
                                          <TableCell>
                                            <Typography className={claseCss.textTitulo}>$50.00</Typography>
                                        </TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>
                                            <Typography className={claseCss.textTitulo}>Envio</Typography>
                                        </TableCell>
                                          <TableCell>
                                            <Typography className={claseCss.textTitulo}>$5.00</Typography>
                                        </TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>
                                            <Typography className={claseCss.textTitulo}>Impuesto</Typography>
                                        </TableCell>
                                          <TableCell>
                                            <Typography className={claseCss.textTitulo}>$8.00</Typography>
                                        </TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>
                                            <Typography className={claseCss.textTitulo}>Total</Typography>
                                        </TableCell>
                                          <TableCell>
                                            <Typography className={claseCss.textTitulo}>$63.00</Typography>
                                        </TableCell>
                                    </TableRow>
                                    
                                    <TableRow>
                                        <TableCell colSpan={2}>
                                            {/* boton para usuario */}
                                            {/* <Button variant="contained" color="primary" size="large" fullWidth className={claseCss.gridmb}>
                                                Paypal
                                            </Button>
                                            <Button variant="contained"  size="large" fullWidth >
                                                Tarjeta de Creedito ó Debito
                                            </Button> */}
                                                {/* boton pra el admin */}
                                            <Button variant="contained" color="primary" size="lage" fullWidth>Marcar Como Entregado</Button>
                                        </TableCell>
                                    </TableRow>
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Grid>
            </Grid>
        </Container>
        
    );

    return html;
};


export default OrdenCompra;