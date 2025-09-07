//  Declarar las variables
let nombreCliente = "Carlos Pérez";
let producto = "Chocolate";
let precioUnidad = 2.5;
let cantidad = 6;
let cupon = "SWEET17";

// Modificaciones
console.log(`Cliente: ${nombreCliente.toUpperCase()}`);
console.log(`Producto: ${producto}`);
console.log(`Longitud del producto: ${producto.length}`);

// Subtotal
let subtotal = precioUnidad * cantidad;
console.log(`Subtotal: $${subtotal.toFixed(2)}`);

// Descuento
let descuento = cupon.startsWith("SWEET") ? subtotal * 0.10 : 0;

// Acumula el valor del descuento
let totalDescuento = 0;
totalDescuento += descuento;
console.log(`Descuento: $${totalDescuento.toFixed(2)}`);

// Total final
let total = subtotal - totalDescuento;
console.log(`Total Final: $${total.toFixed(2)}`);

// Evaluar compra
let tipoCompra = (cantidad > 3 && subtotal >= 10) ? "Compra grande" : "Compra regular";
console.log(`Resultado: ${tipoCompra}`);
