import { Button, CardMedia, Container, FormControl, Grid, MenuItem, Paper, Select, Table, TableBody, TableCell, TableContainer, TableRow, TextField, Typography } from "@material-ui/core";
import React, { useEffect, useState } from "react";
import useStyles from "../../theme/useStyle";
import { getProducto } from "../../actions/ProductoActions";
import { addItem } from "../../actions/CarritoCompraAction";
import { useStateValue } from "../../Contexto/store";

const DetalleProducto = (props) =>{

const [{sesionCarrito},dispatch] = useStateValue();

const [productoSeleccionado,setProductoSelecionado] = useState({
    id : 0,
    nombre : "",
    descripcion :"",
    stock : 0,
    marcaId : 0,
    marcaNombre : "",
    categoriaId : 0,
    categoriaNombre : "",
    precio : 0.0,
    imagen : ""
});

const [Cantidad, setCantidad] = useState(1);

useEffect(()=>{

    const id = props.match.params.id;

    const getProductoAsync = async () =>{

        const response = await getProducto(id);
        setProductoSelecionado(response.data);
    };
    getProductoAsync();

},[]);

const verCariito = async ()=>{

    const item = {
        id : productoSeleccionado.id,
        producto: productoSeleccionado.nombre ,
        precio : productoSeleccionado.precio,
        cantidad : Cantidad,
        imagen : productoSeleccionado.imagen,
        marca : productoSeleccionado.marcaNombre,
        categoria : productoSeleccionado.categoriaNombre
    
    }


    await addItem(sesionCarrito,item,dispatch);

    props.history.push("/carritoCompras");

};    

const claseCss = useStyles();

    const html = (
        <Container className={claseCss.containermt}>
            <Typography variant="h4" className={claseCss.textTitulo}>
                {productoSeleccionado.nombre}
            </Typography>
            <Grid container spacing={4} className={claseCss.gridmb}>
                <Grid item lg={8} md={8} sm={8} xs={12}>
                    <Paper variant="outlined" square className={claseCss.paperImg}>
                        <CardMedia image="/Imagenes/istockphoto-2101241739-612x612.jpg" title={productoSeleccionado.nombre} className={claseCss.mediaDetalle}>

                        </CardMedia>
                    </Paper>
                </Grid>
                 <Grid item lg={4} md={4} sm={4} xs={12}>
                    <TableContainer component={Paper} variant="outlined">
                        <Table>
                            <TableBody>
                                <TableRow>
                                    <TableCell>
                                        <Typography variant="subtitle2">
                                            Precio
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="subtitle2">
                                            ${productoSeleccionado.precio}
                                        </Typography>
                                    </TableCell>
                                    
                                </TableRow>
                                 <TableRow>
                                    <TableCell>
                                        <Typography variant="subtitle2">
                                            Cantidad
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                       <TextField
                                        id="catidad-producto"
                                       label=""
                                       type="number"
                                       value={Cantidad}
                                       onChange={event => setCantidad(event.target.value)}
                                       InputLabelProps={{
                                        shrink : true
                                       }}
                                       
                                       />

                                    </TableCell>
                                    
                                </TableRow>

                                <TableRow>
                                    <TableCell colSpan={2}>
                                        <Button
                                            variant="contained"
                                            color="primary"
                                            size="large"
                                            onClick={()=> verCariito()}
                                        >Agergar a Carrito</Button>
                                    </TableCell>
                                </TableRow>

                            </TableBody>
                        </Table>
                    </TableContainer>
                 </Grid>

                   <Grid item lg={8} md={8} sm={8} xs={12}>
                        <Grid container spacing={2}>
                            <Grid item md={6}>
                                <Typography className={claseCss.textDetalle}>Precio : {productoSeleccionado.precio}</Typography>
                                <Typography className={claseCss.textDetalle}>Unidades Disponibles  : {productoSeleccionado.stock}</Typography>
                                <Typography className={claseCss.textDetalle}>Marca : {productoSeleccionado.marcaNombre}</Typography>
                                <Typography className={claseCss.textDetalle}>Temporada : {productoSeleccionado.categoriaNombre}</Typography>
                            </Grid>
                             <Grid item md={6}>
                                <Typography className={claseCss.textDetalle}>Descipción : </Typography>
                                <Typography className={claseCss.textDetalle}>{productoSeleccionado.descripcion}</Typography>
                             </Grid>
                        </Grid>

                   </Grid>
            </Grid>
        </Container>
    );


    return html;

};


export default DetalleProducto;