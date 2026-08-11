import React from "react";
import useStyles from "../../../theme/useStyle";
import { Button, Container, Grid, Icon, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@material-ui/core";

const ListaPedidos = (props) =>{
    const  claseCss = useStyles();

    const verDetalles = () =>{
        const id = "caf57401-9dfa-4745-bb59-4f7ba8a7d070";
        props.history.push("/ordenCompra/"+id);
    };

    const html = (
        <Container className={claseCss.containermt}>
            <Grid container  spacing={2}>
                <Typography variant="h4" className={claseCss.textTitulo}>Pedidos</Typography>
                
                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>ID</TableCell>
                                <TableCell>USUARIO</TableCell>
                                <TableCell>FECHA</TableCell>
                                <TableCell>TOTAL</TableCell>
                                <TableCell>PAGADO</TableCell>
                                <TableCell>ENTREGADO</TableCell>
                                <TableCell>ACCIONES</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                             <TableRow>
                                <TableCell>caf57401-9dfa-4745-bb59-4f7ba8a7d070</TableCell>
                                <TableCell>JOSE ANTONIO</TableCell>
                                <TableCell>2020-12-22</TableCell>
                                <TableCell>$60.00</TableCell>
                                <TableCell>2020-12-23</TableCell>
                                <TableCell>
                                    <Icon className={claseCss.iconDelivered}>
                                        check
                                    </Icon>
                                </TableCell>
                                <TableCell>
                                    <Button variant="contained" color="inherit" onClick={verDetalles}>Detalles</Button>
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </TableContainer>
            </Grid>
        </Container>
    );

    return html;
};

export default ListaPedidos;