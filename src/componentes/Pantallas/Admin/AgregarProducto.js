import React, { useState } from "react";
import useStyles from "../../../theme/useStyle";
import { Avatar, Button, Container, FormControl, Grid, InputLabel, MenuItem, Select, TextField, Typography } from "@material-ui/core";
import ImageUploader from 'react-images-upload';
import { CrearProducto } from "../../../actions/ProductoActions";
import { v4  as uuidv4 } from "uuid";

const ClearProducto  = {
    id : 0,
     nombre : "",
        precio : "",
        stock : "",
        descripcion : "",
        idMarca : "",
        idCategoria : "",
        imagen : "",
        file : ""
};


const AgregarProducto = (props) =>{
    const claseCss = useStyles();

  

    const [categoria, setCategoria] = useState("");
    const [marca, setMarca] = useState("");

    const [producto, setProducto] = useState({
        id : 0,
        nombre : "",
        precio : "",
        stock : "",
        descripcion : "",
        idMarca : 0,
        idCategoria : 0,
        imagen : "",
        file : ""
    });

    const handleCategoriaChange = (event) =>{
        setCategoria(event.target.value);
    }

    const handleMarcaChange = (event) =>{
        setMarca(event.target.value);
    }

    const handleCrearProductoChange = (event) => {
        const {name,value} = event.target;
        
        setProducto(prevent =>( {
            ...prevent,
              [name] : value    
        }));
    }

    const subirImgen = (imagenes) => {
        const foto = imagenes[0];
        
        setProducto(prevent =>( {
            ...prevent,
              file : foto    
        }));
    }


    const guardarProducto = () => {

        producto.idCategoria = categoria;
        producto.idMarca    = marca;

        CrearProducto(producto).then(response => {
                setProducto(ClearProducto);
               props.history.push("/admin/listaProductos");
        });


    }


    const keyImage = uuidv4();

    const html = (

        <Container className= {claseCss.containermt}>
            <Grid container justifyContent="center" >
                <Grid item sm={6} xs={12} >
                    <Typography variant="h4" className={claseCss.textTitulo}> Agregar Producto</Typography>
                    <form onSubmit={(e) => e.preventDefault()} className={claseCss.form}>
                        <TextField
                             label="Nombre del Producto"
                            variant="outlined"
                            fullWidth
                            className={claseCss.gridmb}
                            InputLabelProps={{
                                shrink: true
                            }}
                            name="nombre"
                            value={producto.nombre}
                            onChange={handleCrearProductoChange}
                        />
                        <TextField
                            label="Precio"
                            variant="outlined"
                            fullWidth
                            className={claseCss.gridmb}
                            InputLabelProps={{
                                shrink: true
                            }}
                            name="precio"
                            value={producto.precio}
                            onChange={handleCrearProductoChange}
                        />
                       
                        <TextField
                            label="Stock"
                            variant="outlined"
                            fullWidth
                            className={claseCss.gridmb}
                            InputLabelProps={{
                                shrink: true
                            }}
                            name="stock"
                            value={producto.stock}
                            onChange={handleCrearProductoChange}
                        />
                        <TextField
                            label="Descripción"
                            multiline
                            maxRows={4}
                            variant="outlined"
                            fullWidth
                            className={claseCss.gridmb}
                            InputLabelProps={{
                                shrink: true
                            }}
                            name="descripcion"
                            value={producto.descripcion}

                            onChange={handleCrearProductoChange}
                           />
                        <FormControl className={claseCss.FormControl}  >

                           <InputLabel id="marca-select-label" ></InputLabel>     
                           <Select 
                           labelId="marca-select-label"
                           id="marca-select"
                           value={marca}
                           onChange={handleMarcaChange} >
                                <MenuItem value= {1}>  Nike</MenuItem>
                                <MenuItem value= {2}>  addidas</MenuItem>
                                <MenuItem value= {3}>  Maldiva</MenuItem>
                           </Select>
                        </FormControl>

                         <FormControl className={claseCss.FormControl} >

                           <InputLabel id="categoria-select-label" ></InputLabel>     
                           <Select 
                           labelId="categoria-select-label"
                           id="categoria-select"
                           value={categoria}
                           onChange={handleCategoriaChange} >
                                <MenuItem value= {1}>  verano</MenuItem>
                                <MenuItem value= {2}>  invierno</MenuItem>
                                <MenuItem value= {3}>  primavera</MenuItem>
                           </Select>
                        </FormControl>    


                        <Grid container spacing={2} >
                                <Grid item sm={6} xs = {12}>
                                    <ImageUploader 
                                        withIcon = {true}
                                        singleImage= {true}
                                        key={keyImage}
                                        buttonText="Buscar Imagen"
                                        imgExtension={['.jpg', '.jpeg', '.png','.gif']}
                                        maxFileSize={5242880}
                                        onChange={subirImgen}
                                    />
                                </Grid>
                                  <Grid item sm={6} xs = {12}>
                                   <Avatar variant = "square" className={claseCss.avatarProducto}></Avatar>
                                </Grid>
                                <Button variant="contained" color="primary" onClick={guardarProducto}>Agregar</Button>
                        </Grid>
                    </form>
                </Grid>
            </Grid>
        </Container>
    );

    return html;
};

export default AgregarProducto;