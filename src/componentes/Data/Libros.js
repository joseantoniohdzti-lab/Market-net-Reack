let librosArray = [];
let key = 0;

export const agregarLibro = (libro) =>{

    let libroJson = libro;
    key ++;
    
    libroJson.key = key;

    librosArray.push(libroJson);

    console.log(librosArray);
};

 export const listarLibros = ()=>{
    return librosArray;
};

 export const ObtenerLibroKey  = (id)=>{

    const libroData = librosArray.find(x =>{ return x.key === id} );

    return libroData;

};

 export const guardarEditar = (dataLibro) =>{

    librosArray.forEach(item =>{
        if(item.key === dataLibro.id){

            item.categoria  = dataLibro.categoriaE;
            item.titulo = dataLibro.tituloE;
            item.autor = dataLibro.autorE;
        }
    });

    return librosArray;

};


export const eliminarLibro = (data) => {
    librosArray  = librosArray.filter(x =>{ return x.key !== data.key} );
   const newData = listarLibros();
   return newData;
};