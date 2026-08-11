import React, {  useState } from "react";
import useStyles from "../../theme/useStyle";
import { Button, CardMedia, Container, Divider, FormControl, FormControlLabel, FormLabel, Grid, Paper, Radio, RadioGroup, Step, StepLabel, Stepper, Table, TableBody, TableCell, TableContainer, TableRow, TextField, Typography } from "@material-ui/core";

const ProcesoCompras = (props)=>{
    const claseCss = useStyles();

    const [activeStep,setActiveStep] = useState(1);

    const continuarProceso = () =>{
        setActiveStep((prevActiveStep)=> prevActiveStep+1 );
    };

     const retrocederProceso = () =>{
        setActiveStep((prevActiveStep)=> prevActiveStep -1 );
    };

    const realizarPedido = () =>{

        const idCompra = "0655483e-444f-4659-9785-e1191763fd8d";
            props.history.push("/ordenCompra/"+ idCompra);
    };

    const html = (
        <Container className={claseCss.containermt}>
            <Stepper activeStep={activeStep} alternativeLabel>
                <Step>
                    <StepLabel>Registrarse</StepLabel>
                </Step>
                 <Step>
                    <StepLabel>Envio</StepLabel>
                </Step>
                 <Step>
                    <StepLabel>Metodo de Pago</StepLabel>
                </Step>
                 <Step>
                    <StepLabel>Realizar Pedido</StepLabel>
                </Step>
            </Stepper>
            {activeStep === 1? ( 
                <Grid md={6} xs={12} className={claseCss.gridPC} >
                   <Typography variant="h6" className={claseCss.textTitulo}>Envio Del Producto</Typography> 
                   <form onSubmit={(e)=> e.preventDefault()} className={claseCss.form}>
                        <Grid container spacing={4}>
                            <Grid item xs={12}>
                                <TextField label="Direccion" fullWidth InputLabelProps={{shrink:true}} >
                                </TextField>
                            </Grid>
                             <Grid item xs={12}>
                                <TextField label="Ciudad" fullWidth InputLabelProps={{shrink:true}} >
                                </TextField>
                            </Grid>
                             <Grid item xs={12}>
                                <TextField label="Pais" fullWidth InputLabelProps={{shrink:true}} >
                                </TextField>
                            </Grid>
                             <Grid item xs={12}>
                              <Button variant="contained" color="primary" onClick={continuarProceso}>
                                Continuar
                              </Button>
                            </Grid>
                        </Grid>
                   </form>
                </Grid>

                ):   activeStep === 2?(
                <Grid md={3} xs ={12} className={claseCss.gridPC}>
                    <Typography variant="h6" className={claseCss.textTitulo}>
                        Metodo de Pago
                    </Typography>
                    <Grid  item xs={12}>
                        <FormControl className={claseCss.FormControl}>
                            <FormLabel>Selecione Metodo</FormLabel>
                            <RadioGroup>
                                <FormControlLabel value="Paypal" control={<Radio color="primary" label="Paypal o Tarjeta"></Radio>}/>
                            </RadioGroup>
                        </FormControl>
                    </Grid>
                    <Grid item  xs={12}>
                        <Button variant="contained" color="primary" className={claseCss.btnAnterior} onClick={retrocederProceso}>
                            Anterior
                        </Button>
                        <Button variant="contained" color="primary" className={claseCss.btnSiguiente} onClick={continuarProceso}>
                            Continuar
                        </Button>
                    </Grid>
                </Grid>) : activeStep === 3? (
                <Grid container className={claseCss.gridPC}>
                    <Grid item md={8} xs={12} className={claseCss.gridLR}>
                        <Typography variant="h6" className={claseCss.textTitulo}>
                            Envio
                        </Typography>
                        <Typography>
                            Direccion : Calle 2, Cali, colombia
                        </Typography>
                        <Divider className={claseCss.divaider}/>
                          <Typography variant="h6" className={claseCss.textTitulo}>
                            Metodo de Pago
                        </Typography>
                        <Typography>
                            Metodo : Paypal
                        </Typography>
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
                        <Button variant="contained" color="primary" className={claseCss.btnSiguiente} onClick={retrocederProceso}>
                            Anterior
                        </Button>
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
                                        <TableCell>
                                            <Button variant="contained" color="primary" size="large" onClick={realizarPedido}>
                                                Relizar Pedido
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Grid>
                </Grid>) : null
            }
        </Container>
    );

    return html;
};

export default ProcesoCompras;