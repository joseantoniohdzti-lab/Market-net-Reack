import {  makeStyles } from "@material-ui/core";
import theme from "./them";
import { green, red } from "@material-ui/core/colors";



const useStyles = makeStyles({
    containermt : {
        marginTop : 30
    },

    card : {
        padding : 30
    },
    avatar : {
        backgroundColor : "#0f80aa",
        width:80,
        height : 80
    },
    icon : {
        fontSize:60
    },
    form : {
        marginTop:40,
        marginBottom: 10

    },
    gridmb : {
        marginBottom:20
    },
    link : {
        marginTop:8,
        fontSize : "1.1rem",
        fontFamily : "Roboto",
        lineHeight : 1.5,
        color : theme.palette.primary.main,
        textDecoration : "none"

    },
   botonIngresar: {
        marginBottom: 20,
        width: "100%",
        height : "100%",
        backgroundColor : "#0f80aa",
        cursor: "pointer"
    },
    appBar : {
        paddingTop : 8,
        paddingBottom : 8
    },
    grow:{
        flexGrow : 0,
        [theme.breakpoints.up('md')] : {flexGrow : 1}
    },
    linkAppBarLogo : {
        display : "inline-flex",
        alignItems:"center",
        color:"inherit",
        textDecoration : "none"
    },
    mr :{
        marginRight:3
    },
    linkAppBarDesk : {
        display : "inline-flex",
        alignItems : "center",
        padding : "6px 16px",
        color :"inherit",
        textDecoration : "none"

    },
    btnIcon : {
            fontSize : 14,
            padding : 0
    },
    listMenu : {
        width : "250px"
    },
    listItem : {
        padding : 0

    },
    linkAppBarMobil : {
        display : "inline-flex",
        alignItems : "center",
        width : "100%",
        padding : "8px 16px"
    },
    listItemIcon : {
        minWidth : "35px"
    },
    SecctionDesktop : {
        display :"none",
        [theme.breakpoints.up('md')] : {display : "flex"}
    },
    SecctionMovil : {
        display : "flex",
        flexGrow : 1,
        [theme.breakpoints.up('md')] : {display : "none"}
    },
    btnEliminar : {
        backgroundColor : red,
        color : "white"
    },
    textTitulo :{
        fontWeight:600,
        color:"#494949",
        marginBottom : 10

    },
    media : {
        height : 250,
        backgroundColor : "#f2f2f2",
        margin: "15px 15px 0 15px"
    },
    price : {
        float:"right",
        padding :"0 20px 0 20px",
        backgroundColor  : "#0f80aa"
    },
    textCard : {
        fontWeight : "bold",
        color :"#656565",
        marginBottom : 8
    },
    paperImg:{
        backgroundColor : "#f2f2f2"
    },
    mediaDetalle:{
        width : 380,
        height : 380,
        margin :"auto"
    },
    textDetalle : {
        fontWeight : 500,
        color :"#494949",
        marginBottom : 5
    },
    imgProductoCC : {
        backgroundColor:"#f2f2f2",
        width : 80,
        height : 70
    },
    paperPadding : {
        padding : "20px"
    },
    gridPC : {
        margin:"auto",
        marginTop : 20
    },
    btnAnterior : {
        marginRight : 8
    },
    FormControl : {
        //margin : 12,
        margin : theme.spacing(2),
        width : 250
        
    },
    gridLR : {
        paddingLeft : 30,
        paddingBottom : 20,
        paddingRight : 30
    },
    divaider : {
        marginTop : 12,
        marginBottom : 12
    },
    imgProductoPc : {
        backgroundColor : "#f2f2f2",
        width : 50,
        height : 40
    },
    textEnvio : {
        lineHeight : 3
    },
    alerNotDelivered : {
        marginTop : 5,
        padding : "15px 15px 5px 15px",
        marginBottom : 20,
        backgroundColor : "#ffcccc"
    },
     alerDelivered : {
        marginTop : 5,
        padding : "15px 15px 5px 15px",
        marginBottom : 20,
        backgroundColor : "#d6f5d6"
    },
    avatarPerfil:{
        width : 150,
        height : 150,
        backgroundColor : "#0f80aa"
        
    },
    textPerfil : {
        marginTop : 20
    },
    imageUploder : {
        padding : 0,
        margin : "-25px auto 15px",
        width : 0
    },table:{
        border : "1px solid #e0e0e0"
    },iconDelivered : {
        color : green,
        fontWeight : 900
    },iconNotDelivered : {
        color : red,
        fontWeight : 900
    },avatarPerfilAppBar:{
        marginRight : 8,
        backgroundColor : "#f2f2f2"
    },listSubItem : {
        padding : "0 0 0 30px"
    },checkBox:{
        display : "block",
        padding : 0,
        marginTop : 5,
        marginBottom : 5
        
    },btnAgregar : {
        float : "right"
    },avatarProducto : {
        width : 175,
        height : 175,
        backgroundColor : "#f2f2f2"
    }

 
});

export default useStyles;