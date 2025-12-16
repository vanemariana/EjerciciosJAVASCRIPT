// 1.1 Consigue el valor "HULK" del array de avengers y muestralo por consola.
const avengers = ["HULK", "SPIDERMAN", "BLACK PANTHER"];
console.log("Ejercicio 1.1");
console.log("Valor HULK del array de Avengers: " + avengers[0]);

// 1.2 Cambia el primer elemento de avengers a "IRONMAN"
// const avengers = ["HULK", "SPIDERMAN", "BLACK PANTHER"];
avengers[0] = "IRONMAN";
console.log("Ejercicio 1.2");
console.log(avengers);

// 1.3 console numero de elementos en el array usando la propiedad correcta de Array.
// const avengers = ["HULK", "SPIDERMAN", "BLACK PANTHER"];
let numsArray = avengers.length;
console.log("Ejercicio 1.3");
console.log("Numero de elementos en el array: " + numsArray);

// 1.4 Añade 2 elementos al array: "Morty" y "Summer". 
const rickAndMortyCharacters = ["Rick", "Beth", "Jerry"];
rickAndMortyCharacters.push("Morty", "Summer");
console.log("Ejercicio 1.4");
console.log("Inclusión de dos nuevos elementos: " + rickAndMortyCharacters);
// Muestra en consola el último personaje del array
console.log("último elemento del array: " + rickAndMortyCharacters[4]);

// 1.5 Elimina el último elemento del array y muestra el primero y el último por consola.
const rickAndMortyCharacters2 = ["Rick", "Beth", "Jerry", "Morty", "Summer", "Lapiz Lopez"];
console.log("Ejercicio 1.5");
console.log("Array rickAndMortyCharacters2: " + rickAndMortyCharacters2);
rickAndMortyCharacters2.pop();
console.log("Array eliminando ultimo elemento: " + rickAndMortyCharacters2);
console.log("Primer elemento: " + rickAndMortyCharacters2[0] + " Y último elemento: " + rickAndMortyCharacters2[4]);

// 1.6 Elimina el segundo elemento del array y muestra el array por consola.
const rickAndMortyCharacters3 = ["Rick", "Beth", "Jerry", "Morty", "Summer", "Lapiz Lopez"];
console.log("Ejercicio 1.6");
console.log("Array rickAndMortyCharacters3: " + rickAndMortyCharacters3);
rickAndMortyCharacters3.splice(1, 1);
console.log("Array nuevo: " + rickAndMortyCharacters3);
