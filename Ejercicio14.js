//Contador de repeticiones: Crea una función que nos devuelva el número de veces que se repite 
// cada una de las palabras que lo conforma. Puedes usar este array para probar tu función:

const counterWords = [
  'code',
  'repeat',
  'eat',
  'sleep',
  'code',
  'enjoy',
  'sleep',
  'code',
  'enjoy',
  'upgrade',
  'code'
];
function repeatCounter(counterWords) {
  let resultado = {};
  counterWords.sort();
  counterWords.forEach(element => {
    resultado[element] = (resultado[element] || 0) + 1;
  });
  console.log(resultado);
  return resultado;
}
repeatCounter(counterWords);