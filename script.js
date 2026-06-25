// Array de objetos con los empleados del ejercicio

const empleados = [

    {nombre:"Flores Carina",categoria:"A",antiguedad:8},
    {nombre:"Garcia Carlos",categoria:"A",antiguedad:17},
    {nombre:"Palacios Javier",categoria:"B",antiguedad:9},
    {nombre:"Pereyra Esteban",categoria:"C",antiguedad:17},
    {nombre:"Rios Gisella",categoria:"A",antiguedad:19},
    {nombre:"Rodriguez Mirta",categoria:"B",antiguedad:20},
    {nombre:"Silva Jorge",categoria:"C",antiguedad:25},
    {nombre:"Suarez Alberto",categoria:"A",antiguedad:5},
    {nombre:"Torres Roxana",categoria:"C",antiguedad:10},
    {nombre:"Vila Ana Maria",categoria:"B",antiguedad:30}

];


// Devuelve el sueldo bruto según la categoría

function obtenerBruto(categoria){ // La función obtenerBruto toma un parámetro categoria y devuelve el sueldo bruto correspondiente según la categoría del empleado. Se utiliza una estructura condicional if para verificar la categoría y retornar el valor adecuado.

    if(categoria === "A"){
        return 1840;
    }

    if(categoria === "B"){
        return 1080;
    }

    return 2000;
}


// Calcula toda la liquidación

function calcularLiquidacion(empleado){

    let bruto = obtenerBruto(
        empleado.categoria
    );

    let jubilacion = bruto * 0.11;

    let sindicato = bruto * 0.04;

    let obraSocial = bruto * 0.03;

    let premio = 0;

    // Premio si supera 17 años

    if(empleado.antiguedad > 17){
        premio = 100;
    }

    let neto =
        bruto +
        premio -
        jubilacion -
        sindicato -
        obraSocial;

    return{
        bruto,
        jubilacion,
        sindicato,
        obraSocial,
        premio,
        neto
    };

}


// Mostrar tabla completa

function mostrarTabla(){

    let tbody =
    document.querySelector( 
        "#tablaEmpleados tbody"
    );

    empleados.forEach(empleado=>{

        let datos =
        calcularLiquidacion(empleado);

        let fila =
        document.createElement("tr");

        // Menor a 15 rojo
        if(empleado.antiguedad < 15){
            fila.classList.add("rojo"); //classList.add() se utiliza para agregar la clase "rojo" a la fila si el empleado tiene menos de 15 años de antigüedad, aplicando un estilo rojo a esa fila en la tabla.
        }

        // Mayor a 20 azul
        if(empleado.antiguedad > 20){
            fila.classList.remove("rojo"); //classList.remove() se utiliza para eliminar la clase "rojo" de la fila si el empleado tiene más de 20 años de antigüedad, asegurando que no se aplique el estilo rojo a empleados con antigüedad superior a 20 años.
            fila.classList.add("azul");
        }

        //innerHTML de la fila con los datos del empleado y su liquidación y el inner sirve para agregar contenido HTML dentro de un elemento. En este caso, se está creando una fila de tabla (<tr>) con varias celdas (<td>) que contienen la información del empleado y los cálculos de su liquidación.
        fila.innerHTML = ` 
            <td>${empleado.nombre}</td>
            <td>${empleado.categoria}</td>
            <td>${empleado.antiguedad}</td>
            <td>$${datos.bruto.toFixed(2)}</td>
            <td>$${datos.jubilacion.toFixed(2)}</td>
            <td>$${datos.sindicato.toFixed(2)}</td>
            <td>$${datos.obraSocial.toFixed(2)}</td>
            <td>$${datos.premio.toFixed(2)}</td>
            <td>$${datos.neto.toFixed(2)}</td>
        `;

        tbody.appendChild(fila);

    });

}


// Reportes pedidos

function generarReportes(){ 

    let reporte =
    document.getElementById("reportes");

    let categoriaA =
    empleados.filter(
        e=>e.categoria==="A"
    );

    let categoriaC =
    empleados.filter(
        e=>e.categoria==="C"
    );

    let netoCategoriaC =
    categoriaC.reduce((acum,e)=>{

        return acum +
        calcularLiquidacion(e).neto;

    },0);

    let mayores1200 =
    empleados.filter(e=>
        calcularLiquidacion(e).neto > 1200
    );

    let mayores6 =
    empleados.filter(
        e=>e.antiguedad > 6
    );

    let cantA =
    empleados.filter(
        e=>e.categoria==="A"
    ).length;

    let cantB =
    empleados.filter(
        e=>e.categoria==="B"
    ).length;

    let cantC =
    empleados.filter(
        e=>e.categoria==="C"
    ).length; //filter se utiliza para crear un nuevo array que contiene solo los empleados que cumplen con la condición especificada (en este caso, la categoría del empleado). Luego, se utiliza .length para obtener la cantidad de empleados en cada categoría.

    reporte.innerHTML = `

    <h3>Cantidad por categoría</h3>

    <p>A: ${cantA}</p>
    <p>B: ${cantB}</p>
    <p>C: ${cantC}</p>

    <hr>

    <h3>Neto total categoría C</h3>

    <p>$${netoCategoriaC.toFixed(2)}</p>

    <hr>

    <h3>Empleados categoría A</h3>

    
    ${categoriaA.map(
        e=>`<p>${e.nombre}</p>`
    ).join("")} 

    <hr>

    <h3>Netos mayores a $1200</h3>

    ${mayores1200.map(
        e=>`<p>${e.nombre} - $${calcularLiquidacion(e).neto.toFixed(2)}</p>`
    ).join("")}

    <hr>

    <h3>Antigüedad superior a 6 años</h3>

    ${mayores6.map(
        e=>`<p>${e.nombre}</p>`
    ).join("")}

    `;
}// Se utiliza map para recorrer el array de empleados de categoría A y generar un párrafo (<p>) con el nombre de cada empleado. Luego, se utiliza join("") para unir todos los párrafos en una sola cadena de texto sin separadores, que se inserta en el HTML del reporte.


// Buscar empleado

function buscarEmpleado(){

    let nombre =
    document.getElementById( //getElementById es un método que se utiliza para obtener un elemento del DOM (Document Object Model) por su ID. En este caso, se está obteniendo el valor del campo de entrada con el ID
        "nombreBuscar"
    ).value.toLowerCase(); //toLowerCase() es un método que se utiliza para convertir una cadena de texto a minúsculas. En este caso, se está utilizando para que la búsqueda del empleado sea insensible a mayúsculas y minúsculas.

    let resultado =
    document.getElementById(
        "resultadoBusqueda"
    );

    let empleado =
    empleados.find(e=>
        e.nombre.toLowerCase()
        .includes(nombre)
    );

    if(!empleado){

        resultado.innerHTML =
        "<p>Empleado no encontrado</p>";

        return;
    }

    let datos =
    calcularLiquidacion(empleado); // Se utiliza calcularLiquidacion para obtener los datos de liquidación del empleado encontrado, que luego se mostrarán en el resultado de la búsqueda.

    resultado.innerHTML = `
        <h3>${empleado.nombre}</h3>
        <p>Categoría: ${empleado.categoria}</p>
        <p>Antigüedad: ${empleado.antiguedad}</p>
        <p>Neto: $${datos.neto.toFixed(2)}</p>
    `;
}


// Ejecutar al iniciar

mostrarTabla();

generarReportes();