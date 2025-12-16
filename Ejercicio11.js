// Calcular promedio de strings: Crea una función que reciba por parámetro un array y cuando 
// es un valor number lo sume y de lo contrario cuente la longitud del string y lo sume. 
// Puedes usar este array para probar tu función.

// pista (typeof).

const mixedElements = [6, 1, 'Rayo', 1, 'vallecano', '10', 'upgrade', 8, 'hub'];
function averageWord(mixedElements) {
    let elementNum = 0;
    let elementString = 0;
    let total = 0;
    for (let i = 0; i < mixedElements.length; i++) {
        const element = mixedElements[i];        
         if (typeof(element) == "number") {
            elementNum  = element + elementNum;      
         } else if(typeof(element) == "string"){
         elementString = element.length + elementString;
     }
    total = elementNum + elementString;
    }
    console.log("Total de elementos tipo Number: " + elementNum);
    console.log("Total de elementos tipo String: " + elementString);
    console.log("Total de elementos Resultante: " + total);
    return;
}
averageWord(mixedElements);