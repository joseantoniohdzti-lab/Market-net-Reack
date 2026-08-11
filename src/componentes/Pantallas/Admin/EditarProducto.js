import React, { useEffect, useState } from "react";
import useStyles from "../../../theme/useStyle";
import { Avatar, Button, Container, FormControl, FormControlLabel, Grid, InputLabel, MenuItem, Select, TextField, Typography } from "@material-ui/core";
import ImageUploader from 'react-images-upload';
import { ActualizarProducto, getProducto } from "../../../actions/ProductoActions";
import {v4 as uuidv4} from "uuid";

const EditarProducto = (props) =>{

    const claseCss = useStyles();

    const [producto,setProducto] = useState({
        id:0,
        nombre : "",
        descripcion: "",
        stock : 0,
        precio : 0.0,
        idMarca : 0,
        idCategoria : 0,
        imagen:"",
        file :"",
        imagenTemporal : null
    });

    const [categoria,setCategoria] = useState("");
    const [marca, setMarca] = useState("");


    const hanleCategoriaChange = (e)=>{

        setCategoria(e.target.value);

    };

    const hanleMarcaChange = (e)=>{

        setMarca(e.target.value);
    }

    const keyImagen = uuidv4();

    const hanleChange = (e) =>{
        
        const {name,value} = e.target;

        setProducto((prev) => ({
            ...prev,
            [name] : value
        }));

    };


    const subirImagen = (imagenes) =>{

        let foto = imagenes[0];

        let fotoUrl = "";

        try{
            fotoUrl = URL.createObjectURL(foto);
        }catch(e){
            console.log(e);
        }

        setProducto((prev)=>({
              ...prev,
              file : foto ,
              imagenTemporal : fotoUrl 
        }));

    }

    const guardarProducto = async () =>{
        producto.idCategoria = categoria;
        producto.idMarca = marca;
        const id = props.match.params.id;
        const result =  await ActualizarProducto(id,producto);
       console.log(result);
       props.history.push("/admin/listaProductos");
    };

    useEffect(()=>{
        const id = props.match.params.id;

        const getProductos = async () =>{

          const response = await  getProducto(id);

            setProducto(response.data);

            setCategoria(response.data.idCategoria);

            setMarca(response.data.idMarca);
        };

        getProductos();
    },[]);


    const html = (
        <Container className={claseCss.containermt}> 
            <Grid container justifyContent="center">
                <Grid item sm = {6} xs={12}>
                    <Typography variant="h4" className={claseCss.textTitulo}>
                        Editar Producto
                    </Typography>
                          <form onSubmit={(e) => e.preventDefault()} className={claseCss.form}>
                        <TextField
                            label="Nombre del Producto"
                            variant="outlined"
                            fullWidth
                            className={claseCss.gridmb}
                            InputLabelProps={{
                                shrink: true
                            }}
                            value={producto.nombre}
                            name="nombre"
                            onChange={hanleChange}
                        />
                        <TextField
                            label="Precio"
                            variant="outlined"
                            fullWidth
                            className={claseCss.gridmb}
                            InputLabelProps={{
                                shrink: true
                            }}
                            value={producto.precio}
                            name="precio"
                            onChange={hanleChange}
                        />
                        <TextField
                            label="Stock"
                            variant="outlined"
                            fullWidth
                            className={claseCss.gridmb}
                            InputLabelProps={{
                                shrink: true
                            }}
                            value={producto.stock}
                            name="stock"
                            onChange={hanleChange}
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
                            value={producto.descripcion}
                            name="descripcion"
                            onChange={hanleChange}
                        />
                        <FormControl className={claseCss.FormControl}>
                            <InputLabel id = "marca-select-label">Marca
                            </InputLabel>
                            <Select
                                labelId="marca-select-label"
                                id="marca-select"
                                value={marca}
                                onChange={hanleMarcaChange}
                            >
                                <MenuItem value = {1}>nike</MenuItem>
                                <MenuItem value = {2}>addidas</MenuItem>
                                <MenuItem value = {3}>Malvina</MenuItem>
                            </Select>
                        </FormControl>
                        
                        <FormControl className={claseCss.FormControl}>
                            <InputLabel id = "categoria-select-label">Categoria
                            </InputLabel>
                            <Select
                                labelId="categoria-select-label"
                                id="categoria-select"
                                value={categoria}
                                onChange={hanleCategoriaChange}
                            >
                                <MenuItem value = {1}>verano</MenuItem>
                                <MenuItem value = {2}>invierno</MenuItem>
                                <MenuItem value = {3}>Primavera</MenuItem>
                            </Select>
                        </FormControl>


                        <Grid container spacing={2} >
                                <Grid item sm={6} xs = {12}>
                                    <ImageUploader 
                                        withIcon = {true}
                                        singleImage={true}
                                        buttonText="Buscar Imagen"
                                        imgExtension={['.jpg', '.jpeg', '.png','.gif']}
                                        maxFileSize={5242880}
                                        key={keyImagen}
                                        onChange={subirImagen}
                                    />
                                </Grid>
                                  <Grid item sm={6} xs = {12}>
                                   <Avatar variant = "square" className={claseCss.avatarProducto} src={producto.imagenTemporal ? producto.imagenTemporal : (producto.imagen ? producto.imagen : "/Imagenes/istockphoto-2101241739-612x612.jpg" ) }  ></Avatar>
                                </Grid>
                                <Button variant="contained" color="primary" onClick={guardarProducto} >Actualizar</Button>
                        </Grid>
                    </form>
                </Grid>
            </Grid>
        </Container>
    );

    return html;
};

export default EditarProducto;