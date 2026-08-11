import { Button, Card, Container, Dialog, DialogContent, DialogTitle, Grid, MenuItem, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography } from "@material-ui/core";
import useStyles from "../../theme/useStyle";
import { useEffect, useState } from "react";
import { agregarLibro, eliminarLibro, guardarEditar, listarLibros, ObtenerLibroKey } from "../Data/Libros";

const ClearLibro = {
        categoria : "",
        titulo : "",
        autor : ""
    };
    


const Libro = () =>{
    const claseCss = useStyles();


    const [libro, setLibro]  = useState({
        categoria : "",
        titulo : "",
        autor : ""
    });

    const handleChange = (e) =>{
        const {name,value} = e.target;

        setLibro(prev => ({
            ...prev,
            [name] : value
        }))
    };

    const GuardarData = () =>{
        console.log("Mis Datos Son : ", libro);
        agregarLibro(libro);
        setLibro(ClearLibro);
        
    };


    const[librosArray , setLibrosArray] = useState([]);

    const listarDataLibros = ()=>{
        const data = listarLibros();
        setLibrosArray(data);
    };

    useEffect(()=>{
        listarDataLibros();
    },[librosArray.length]);

    const abrirDialogo = (id) =>{
        SetOpen(true);
            console.log("editar");

       const dataLibro =  ObtenerLibroKey(id);     

       SetLibroEdita({
        id : dataLibro.key,
        categoriaE : dataLibro.categoria,
        tituloE : dataLibro.titulo,
        autorE :dataLibro.autor
       });

    };

    const eliminarData = (data) =>{
        console.log("Eliminar");
       const listaNueva = eliminarLibro(data);
       setLibrosArray(listaNueva);
    };
    

    const [libroEdita , SetLibroEdita] = useState({
        id : 0,
        categoriaE : "",
        tituloE : "",
        autorE : ""
    });

     const handleChangeEdita = (e) =>{
        const {name,value} = e.target;

        SetLibroEdita(prev => ({
            ...prev,
            [name] : value
        }))
    };

    const EditarData = () =>{
        const newData =  guardarEditar(libroEdita);
        console.log("boton edita data",newData);
        cerraDialog();
    };


    const [open, SetOpen] = useState(false);

    const cerraDialog = ()=>{
        SetOpen(false);
    };

    const  html = (
        <Container className={claseCss.containermt}>
            <Grid container justifyContent="center">
                <Grid item lg={7} md={8}>
                    <Card className={claseCss.card} align="center">
                        <Typography variant="h4" >
                            Libro
                        </Typography>

                        <form className={claseCss.form} onSubmit={(e)=> e.preventDefault()}>
                            <Grid container spacing={2}>
                                <Grid item md={12} xs={12} className={claseCss.gridmb}>
                                    <TextField
                                        select
                                        label="Catgoria"
                                        variant="outlined"
                                        fullWidth
                                        align="left"
                                        name="categoria"
                                        value={libro.categoria}
                                        onChange={handleChange}
                                    >
                                        <MenuItem value = "Programacion">Programación</MenuItem>
                                        <MenuItem value = "Historia">Historia</MenuItem>
                                        <MenuItem value = "Matematica">Matematica</MenuItem>
                                    </TextField>
                                </Grid>
                                
                                <Grid item md={6} xs={12} className={claseCss.gridmb}>
                                    <TextField 
                                        label= "Titulo"
                                        variant="outlined"
                                        fullWidth
                                        name="titulo"
                                        value={libro.titulo}
                                        onChange={handleChange}
                                    /> 
                                </Grid>

                                 <Grid item md={6} xs={12} className={claseCss.gridmb}>
                                    <TextField 
                                        label= "Autor"
                                        variant="outlined"
                                        fullWidth
                                        name="autor"
                                        value={libro.autor}
                                        onChange={handleChange}
                                    /> 
                                </Grid>
                                <Grid item md={12} xs={12} className={claseCss.gridmb}>
                                   <Button
                                    variant="contained"
                                    fullWidth
                                    color="primary"
                                    type="submit"
                                    onClick={GuardarData}
                                   >
                                        Guardar
                                   </Button>
                                </Grid>


                            </Grid>
                            
                        </form>
                    </Card>
                </Grid>
            </Grid>

            <TableContainer component={Paper} className={claseCss.containermt}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Categoria</TableCell>
                            <TableCell>Titulo</TableCell>
                            <TableCell>Autor</TableCell>
                            <TableCell align="center" colSpan={2}>Acciones</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {librosArray.map((libroObjet)=>(
                            <TableRow key ={libroObjet.key}>
                            <TableCell>{libroObjet.categoria}</TableCell>
                            <TableCell>{libroObjet.titulo}</TableCell>
                            <TableCell>{libroObjet.autor}</TableCell>
                            <TableCell>
                                <Button
                                variant="contained"
                                color="primary"
                                onClick={() => abrirDialogo(libroObjet.key)}
                                >
                                    Editar
                                </Button>
                            </TableCell>
                            <TableCell>
                                <Button variant="contained" className={claseCss.btnEliminar} onClick={()=> eliminarData(libroObjet)}>
                                    Eliminar
                                </Button>
                            </TableCell>
                        </TableRow>
                        ))}
                        
                    </TableBody>
                </Table>
            </TableContainer>

            <Dialog open={open} onClose={cerraDialog} maxWidth="xs" fullWidth align="center">
                <DialogTitle>Editar Libro</DialogTitle>
                <DialogContent>
                    <form onSubmit={(e)=> e.preventDefault()}>
                         <TextField
                                        select
                                        label="Catgoria"
                                        variant="outlined"
                                        fullWidth
                                        align="left"
                                        name="categoriaE"
                                        className={claseCss.gridmb}
                                        value={libroEdita.categoriaE}
                                        onChange={handleChangeEdita}
                                    >
                                        <MenuItem value = "Programacion">Programación</MenuItem>
                                        <MenuItem value = "Historia">Historia</MenuItem>
                                        <MenuItem value = "Matematica">Matematica</MenuItem>
                                    </TextField>
                                    <TextField 
                                        label= "Titulo"
                                        variant="outlined"
                                        fullWidth
                                        name="tituloE"
                                        value={libroEdita.tituloE}
                                        className={claseCss.gridmb}
                                        onChange={handleChangeEdita}
                                    /> 
                                     <TextField 
                                        label= "Autor"
                                        variant="outlined"
                                        fullWidth
                                        name="autorE"
                                        value={libroEdita.autorE}
                                        className={claseCss.gridmb}
                                        onChange={handleChangeEdita}
                                    /> 

                                     <Button
                                    variant="contained"
                                    fullWidth
                                    color="primary"
                                    className={claseCss.gridmb}
                                    type="submit"
                                    onClick={EditarData}
                                   >
                                        Guardar
                                   </Button>
                    </form>
                </DialogContent>
            </Dialog>
        </Container>
    );


    return html;
};

export default Libro;