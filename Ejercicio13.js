// Buscador de nombres: Crea una función que reciba por parámetro un array y el valor que desea comprobar 
// que existe dentro de dicho array - comprueba si existe el elemento, en caso que existan nos devuelve 
// un true y la posición de dicho elemento y por la contra un false. Puedes usar este array para probar 
// tu función:

const nameFinder = [
  'Peter',
  'Steve',
  'Tony',
  'Natasha',
  'Clint',
  'Logan',
  'Xabier',
  'Bruce',
  'Peggy',
  'Jessica',
  'Marc'
];
function finderName(nameFinder, valor) {
  let position = "";
  let resultado = "";
  for (let i = 0; i < nameFinder.length; i++) {
    if (!nameFinder.includes(valor)) {
        resultado = "Su nombre no existe en el arreglo";                
    }else if (nameFinder.includes(valor)) {
        position = nameFinder.indexOf(valor);  
        resultado = "El valor: " + valor + " existe dentro del array y su posición es: " + position;       
    }    
  }  
  console.log(resultado);  
  return;  
}
finderName(nameFinder, 'Bruce');