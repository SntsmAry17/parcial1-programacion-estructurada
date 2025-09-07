// Objeto asistente
const asistente = {
  id: "AS-123",
  nombre: "Juan Perez",
  edad: 19,
  correo: "juan@gmail.es",
  confirmado: true
};

// Agregar propiedas institución
asistente.institucion = "UNIVO";

// Validar edad
if (parseInt(asistente.edad) < 18) {
  asistente.confirmado = false;
}

// Validar correo
if (!asistente.correo.endsWith(".com")) {
  delete asistente.institucion;
}

// Nombre en minúsculas
console.log(`Nombre: ${asistente.nombre.toLowerCase()}`);

// Convertir edad a string
asistente.edad = asistente.edad.toString();
console.log(`Edad: ${asistente.edad}`);

// Validar ID
console.log(`ID empieza con 'AS-': ${asistente.id.startsWith("AS-")}`);

// Acceso 
let acceso = (asistente.confirmado) ? "ACCESO PERMITIDO" : "ACCESO DENEGADO";
console.log(`Acceso: ${acceso}`);

// Objeto final
console.log(`\n Objeto final:`, asistente);
