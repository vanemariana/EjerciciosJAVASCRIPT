//Usa un bucle para sumar el total de las ventas (sellCount) de todos los productos.

const products = [
  { name: "Funko Dr. Strange", sellCount: 10 },
  { name: "Mochila de protones: Ghostbusters", sellCount: 302 },
  { name: "Sable laser FX", sellCount: 23 },
  { name: "Varita de Voldemort", sellCount: 6 },
];
let sumaVentas = 0;
for (let i = 0; i < products.length; i++) {
    const element = products[i];
    //console.log(element.sellCount);
    sumaVentas = sumaVentas + element.sellCount;
}
console.log("Suma Total de Ventas: " + sumaVentas);