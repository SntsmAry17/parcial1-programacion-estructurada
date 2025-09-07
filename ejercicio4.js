// Creacion del objeto
const pedido = {
  cliente: { 
    nombre: "ana maria GONZALEZ",
    codigoCliente: "USR-123"
  },
  carrito: {
    producto: "Cartera de cuero premium",
    precioUnitario: 85.50,
    cantidad: 3
  },
  cupon: "OFERTA2024",
  creadoEn: new Date()
};

// Normalizar nombre del cliente
pedido.cliente.nombre = pedido.cliente.nombre
  .toLowerCase()
  .replace(/\b\w/g, (c) => c.toUpperCase());

// Año del pedido
const añoPedido = pedido.creadoEn.getFullYear();

// Convertir fecha a formato ISO
const fechaISO = pedido.creadoEn.toISOString();

// Calcular subtotal y descuentos acumulados
let subtotal = pedido.carrito.precioUnitario * pedido.carrito.cantidad;
let descuentos = 0;

if (pedido.cupon && pedido.cupon.startsWith("OFERTA")) {
  descuentos += subtotal * 0.15; 
}
if (pedido.carrito.cantidad >= 3 && subtotal > 100) {
  descuentos += subtotal * 0.05;
}

let total = subtotal - descuentos;

// Validar la informacion
if (!pedido.cliente.codigoCliente.startsWith("CL-")) {
  pedido.observacion = "Código inválido";
}
if (!pedido.carrito.producto || pedido.carrito.producto.length < 3) {
  pedido.carrito.producto = "PRODUCTO DESCONOCIDO";
}
if (!pedido.cupon) {
  delete pedido.cupon;
}

// Operadores ternarios
pedido.estadoPago = (total >= 50) ? "APROBADO" : "RECHAZADO";
pedido.etiquetaEnvio = (total > 120 || pedido.carrito.cantidad >= 5) 
  ? "ENVÍO PRIORITARIO" 
  : "ENVÍO ESTÁNDAR";

// Mostrar resultados
console.log(`Cliente: ${pedido.cliente.nombre}`);
console.log(`Código de cliente: ${pedido.cliente.codigoCliente}`);
console.log(`Año del pedido: ${añoPedido}`);
console.log(`Fecha en ISO: ${fechaISO}`);
console.log(`Producto: ${pedido.carrito.producto}`);
console.log(`Cantidad: ${pedido.carrito.cantidad}`);
console.log(`Precio unitario: $${pedido.carrito.precioUnitario.toFixed(2)}`);
console.log(`Subtotal: $${subtotal.toFixed(2)}`);
console.log(`Descuentos: $${descuentos.toFixed(2)}`);
console.log(`Total: $${total.toFixed(2)}`);
console.log(`Estado de pago: ${pedido.estadoPago}`);
console.log(`Etiqueta de envío: ${pedido.etiquetaEnvio}`);
console.log(`\n Objeto final:`, pedido);
