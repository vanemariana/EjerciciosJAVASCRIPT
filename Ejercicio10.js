//Calcular un promedio (media) es una tarea extremadamente común. 
// Puedes usar este array para probar tu función.

const numbers = [12, 21, 38, 5, 45, 37, 6];
function average(numbers) {
  let number = 0;
  for (let i = 0; i < numbers.length; i++) {
    number = (number + numbers[i]/numbers.length);    
  }
  return number;
}
let promedio = average(numbers);
console.log("El promedio es: " + promedio);