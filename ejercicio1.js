//Declaracion de variables
const nombreCompleto = "Ana Lucia Rodriguez";
const edad = 28;
const salariobase = 1200.50;
let esActivo = true;
let departamento = null;

//Creacion del objeto empleado 
const empleado = {
    nombre: nombreCompleto,
    edad: edad,
    salario: salariobase,
    activo: esActivo,
    fechaIngreso: new Date(),
    habilidades: ["Excel", "PowerPI", "Analisis"]
};

//Manipulacion del objeto
empleado.departamento = "Contabilidad";
empleado.salario = empleado.salario + (empleado.salario *0.15)
delete empleado.activo;

//Salida de la información
console.log(`=== FICHA DE EMPLEADO ===`);
console.log(`Nombre: ${empleado.nombre.toUpperCase()}`);
console.log(`Edad: ${empleado.edad} años`);
console.log(`Salario: $${empleado.salario.toFixed(2)}`);
console.log(`Departamento: ${empleado.departamento.toLowerCase()}`);
console.log(`Año de ingreso: ${empleado.fechaIngreso.getFullYear()}`);
console.log(`Habilidades (${empleado.habilidades.length}): ${empleado.habilidades.join(",")}`);