//Usa un bucle para sumar el total de las ventas (sellCount) de todos los productos y mostrar 
// por consola la media de ventas.

const products = [
  { name: "Funko Dr. Strange", sellCount: 10 },
  { name: "Mochila de protones: Ghostbusters", sellCount: 302 },
  { name: "Sable laser FX", sellCount: 23 },
  { name: "Varita de Voldemort", sellCount: 6 },
];
let sumaVentas = 0;
let mediaVentas = 0;
for (let i = 0; i < products.length; i++) {
    const element = products[i];
    //console.log(element.sellCount);
    sumaVentas = sumaVentas + element.sellCount;
    mediaVentas = (sumaVentas / products.length);
}
console.log("Suma Total de Ventas: " + sumaVentas);
console.log("Media Total de Ventas: " + mediaVentas);