import { Avatar, Button, Card, CardContent, CardMedia, Container, Grid, Typography } from "@material-ui/core";
import React, { useEffect, useState } from "react";
import useStyles from "../../theme/useStyle";
// import { productoArray } from "../Data/prueba";
import { getProductos } from "../../actions/ProductoActions";
import { Pagination } from "@material-ui/lab";
import { addItem } from "../../actions/CarritoCompraAction";
import { useStateValue } from "../../Contexto/store";

const Productos = (props)=>{

    const[{sesionCarrito},dispatch] = useStateValue();

    

    const [paginadorProductos, setPaginadorProductos] = useState(
        {
            cantidaElementos: 0,
            pageNumber: 0,
            pageSize: 0,
            data: [],
            pageCount : 0
        }
    );


    const [requestProductos,setRequestProductos] = useState({
        pageIndex : 1,
        pageSize : 2,
        search : ""
    });

    useEffect(()=>{
        const getListaProductos = async () =>{
           
            const response = await getProductos(requestProductos);
            
            setPaginadorProductos(response.data);
        }

        getListaProductos();
    },[requestProductos]);

    const claseCss = useStyles();
    // const listaProductos = productoArray;

    const verProdcuto = async (item)=>{
        
        props.history.push("/detalleProducto/"+ item.id);
         //await addItem(sesionCarrito,item,dispatch);
    }


    const paginador = (event,value)=>{
        setRequestProductos((anterior) => ({
            ...anterior,
            pageIndex : value
        }));
    };


    try{

      const html = (
           <Container className={claseCss.containermt}>
            <Typography variant="h4" className={claseCss.textTitulo}>
                Productos
            </Typography>
            <Grid container spacing={4}>
            {paginadorProductos.data.map((productosObj)=>(
                    <Grid item lg={3} md={6} sm={6} xs={12} key={productosObj.id}>
                        <Card>
                            <CardMedia image="/Imagenes/istockphoto-2101241739-612x612.jpg" title="Mi Producto" className={claseCss.media} >
                                <Avatar variant="square" className={claseCss.price}>
                                    ${productosObj.precio}
                                </Avatar>
                            </CardMedia>
                            <CardContent>
                                <Typography variant="h6" className={claseCss.textCard}>{productosObj.nombre}</Typography>
                                <Button variant="contained" color="primary" fullWidth onClick={()=> verProdcuto(productosObj)} >
                                    Mas Detalles
                                </Button>
                            </CardContent>

                        </Card>
                    </Grid>
            ))}
            </Grid>
            <Pagination count={paginadorProductos.pageCount} page={paginadorProductos.pageNumber} onChange={paginador} ></Pagination>
           </Container>
        );

        if(!paginadorProductos.data){
            return null;
        }

       return html; 

    }catch(error){
        console.log("Error en productos : " ,error);
    }



};

export default Productos;