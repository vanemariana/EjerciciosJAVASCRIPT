// Valores únicos: Crea una función que reciba por parámetro un array y compruebe si existen elementos 
// duplicados, en caso que existan los elimina para retornar un array sin los elementos duplicados. 
// Puedes usar este array para probar tu función:

// pista (cuando eliminamos algo de un array, su longitud se verá afectada)

const duplicates = [
  'sushi',
  'pizza',
  'burger',
  'potatoe',
  'pasta',
  'ice-cream',
  'pizza',
  'chicken',
  'onion rings',
  'pasta',
  'soda'
];


// function removeDuplicates(duplicates) {
//   const arraySinDuplicados = [];
//   for (let i = 0; i < duplicates.length; i++) {
//     const element = duplicates[i];
//     console.log(element);  
//     if (!arraySinDuplicados.includes(element)) {
//         arraySinDuplicados.push(element);
//     }
//   }
//   return arraySinDuplicados;
// }
// removeDuplicates(duplicates);


const arraySinDuplicados = duplicates.reduce((accu, aitem) => {
    if (!accu.includes(aitem)) {
        accu.push(aitem);        
    }
    return accu;
},[]);
console.log(arraySinDuplicados);