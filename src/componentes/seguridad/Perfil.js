import React, { useEffect, useState } from "react";
import useStyles from "../../theme/useStyle";
import {
    Avatar,
    Button,
    Container,
    Divider,
    Grid,
    Icon,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography
} from "@material-ui/core";
import ImgeUploader from "react-images-upload";
import { useStateValue } from "../../Contexto/store";
import { v4 as uuid4 } from "uuid";
import { ActualizarUsuario } from "../../actions/UsuarioAction";
import { withRouter } from "react-router-dom/cjs/react-router-dom.min";

const Perfil = (props) => {

    const [{ sesionUsuario }, dispatch] = useStateValue();

    const imagenDefault = "/Imagenes/istockphoto-2101241739-612x612.jpg";

    const clasesCss = useStyles();

    const [perfil, setPerfil] = useState({
        id: "",
        nombre: "",
        apellido: "",
        email: "",
        password: "",
        file: "",
        passwordConfirmacion: "",
        imagenTemporal: "",
        imagen: ""
    });

    const verDetalles = () => {
        const id = "0655483e-444f-4659-9785-e1191763fd8d";
        props.history.push("/ordenCompras/" + id);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setPerfil(prev => ({
            ...prev,
            [name]: value
        }));
    };

    useEffect(() => {

        if (sesionUsuario) {

            setPerfil({
                ...perfil,
                ...sesionUsuario.usuario,
                nombre: sesionUsuario.usuario.nombre || "",
                apellido: sesionUsuario.usuario.apellido || "",
                email: sesionUsuario.usuario.email || "",
                password: sesionUsuario.usuario.password || "",
                passwordConfirmacion: sesionUsuario.usuario.passwordConfirmacion || "",
                imagen: sesionUsuario.usuario.imagen || "",
                imagenTemporal: sesionUsuario.usuario.imagenTemporal || ""
            });
        }

    }, [sesionUsuario]);

    const keyImage = uuid4();

    const subirImagen = (imagenes) => {

        let foto = imagenes[0];
        let fotoUrl = "";

        try {

            if (foto) {
                fotoUrl = URL.createObjectURL(foto);
            }

        } catch (e) {
            console.log(e);
        }

        setPerfil((prev) => ({
            ...prev,
            file: foto,
            imagenTemporal: fotoUrl
        }));

    };

    const GuardarUsuario = (e) => {

        e.preventDefault();

        ActualizarUsuario(sesionUsuario.usuario.id, perfil, dispatch).then(response => {

            if (response.status === 200) {

                window.localStorage.setItem(
                    "token",
                    response.data.token
                );

                props.history.push("/");

            } else {

                dispatch({
                    type: "OPEN_SNACKBAR",
                    openMensaje: {
                        open: true,
                        mensaje: "Errores al Actualizar Usuario"
                    }
                });

            }

        });

    };

    const html = (
        <Container className={clasesCss.containermt}>

            <Grid container spacing={2}>

                <Grid item md={3} xs={12}>

                    <Typography
                        variant="h5"
                        className={clasesCss.textTitulo}
                    >
                        Perfil de Usuario
                    </Typography>

                    <form
                        onSubmit={(e) => e.preventDefault()}
                        className={clasesCss.form}
                    >

                        <div
                            style={{
                                position: "relative"
                            }}
                        >

                            <Avatar
                                className={clasesCss.avatarPerfil}
                                src={
                                    perfil.imagenTemporal
                                        ? perfil.imagenTemporal
                                        : (
                                            perfil.imagen
                                                ? perfil.imagen
                                                : imagenDefault
                                        )
                                }
                            />

                            <ImgeUploader
                                onChange={subirImagen}
                                key={keyImage}
                                withIcon={false}
                                buttonStyles={{
                                    borderRadius: "50%",
                                    padding: 10,
                                    margin: 0,
                                    position: "absolute",
                                    bottom: 15,
                                    left: 15
                                }}
                                clasesCss={clasesCss.imageUploder}
                                buttonText="Agregar"
                                label="Selecciona una imagen"
                                imgExtension={[
                                    ".jpg",
                                    ".gif",
                                    ".png",
                                    ".jpeg"
                                ]}
                                maxFileSize={5242880}
                            />

                        </div>

                        <TextField
                            label="Nombre"
                            variant="outlined"
                            fullWidth
                            name="nombre"
                            type="text"
                            onChange={handleChange}
                            value={perfil.nombre || ""}
                            className={clasesCss.textPerfil}
                        />

                        <TextField
                            label="Apellido"
                            variant="outlined"
                            fullWidth
                            name="apellido"
                            type="text"
                            onChange={handleChange}
                            value={perfil.apellido || ""}
                            className={clasesCss.textPerfil}
                        />

                        <TextField
                            label="Correo Electronico"
                            variant="outlined"
                            fullWidth
                            name="email"
                            type="email"
                            onChange={handleChange}
                            value={perfil.email || ""}
                            className={clasesCss.textPerfil}
                        />

                        <Divider
                            className={clasesCss.divaider}
                        />

                        <TextField
                            variant="outlined"
                            fullWidth
                            name="password"
                            type="password"
                            placeholder="Contraseña"
                            onChange={handleChange}
                            value={perfil.password || ""}
                            className={clasesCss.textPerfil}
                        />

                        <TextField
                            variant="outlined"
                            fullWidth
                            name="passwordConfirmacion"
                            type="password"
                            placeholder="Confirmar Contraseña"
                            onChange={handleChange}
                            value={perfil.passwordConfirmacion || ""}
                            className={clasesCss.textPerfil}
                        />

                        <Button
                            onClick={GuardarUsuario}
                            color="primary"
                            fullWidth
                            variant="contained"
                            className={clasesCss.textPerfil}
                        >
                            Actualizar
                        </Button>

                    </form>

                </Grid>

                <Grid item xs={12} md={9}>

                    <Typography
                        variant="h5"
                        className={clasesCss.textTitulo}
                    >
                        Mis Pedidos
                    </Typography>

                    <TableContainer
                        className={clasesCss.form}
                    >

                        <Table
                            className={clasesCss.table}
                        >

                            <TableHead>

                                <TableRow>

                                    <TableCell>
                                        ID
                                    </TableCell>

                                    <TableCell>
                                        FECHA
                                    </TableCell>

                                    <TableCell>
                                        TOTAL
                                    </TableCell>

                                    <TableCell>
                                        PAGADO
                                    </TableCell>

                                    <TableCell>
                                        ENTREGADO
                                    </TableCell>

                                    <TableCell>
                                        ACCIONES
                                    </TableCell>

                                </TableRow>

                            </TableHead>

                            <TableBody>

                                <TableRow>

                                    <TableCell>
                                        0655483e-444f-4659-9785-e1191763fd8d
                                    </TableCell>

                                    <TableCell>
                                        2020-12-15
                                    </TableCell>

                                    <TableCell>
                                        60.00
                                    </TableCell>

                                    <TableCell>
                                        2020-12-15
                                    </TableCell>

                                    <TableCell>
                                        <Icon
                                            className={
                                                clasesCss.iconNotDelivered
                                            }
                                        >
                                            clear
                                        </Icon>
                                    </TableCell>

                                    <TableCell>
                                        <Button
                                            variant="contained"
                                            onClick={verDetalles}
                                        >
                                            Detalle
                                        </Button>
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

export default  withRouter(Perfil);
