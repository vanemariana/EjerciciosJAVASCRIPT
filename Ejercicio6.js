// 1.1 Crea un bucle for que vaya desde 0 a 9 y muestralo por consola.
console.log("Bucle for");
let variables = [];
for (let i=0; i<=9; i++){
    let variable = [i]; 
    console.log(variable);
}

// 1.2 Crea un bucle for que vaya desde 0 a 9 y muestralo por consola solo 
// cuando el resto del numero dividido entre 2 sea 0.
console.log("Bucle for solo con resto dividido");
let variables2 = [];
for (let i=0; i<=9; i++){
    let variable2 = [i]; 
    if((variable2 % 2) == 0){
        console.log(variable2);
    }
}

// 1.3 Crea un bucle para conseguir dormir contando ovejas. 
// Este bucle tiene que dar 10 vueltas, es decir, 10 console.log.
// Muestra por consola un mensaje diciendo 'Intentando dormir 🐑' en cada vuelta del bucle 
// y cambia el mensaje en la décima vuelta a 'Dormido!'.
console.log("Bucle para conseguir dormir");
let variables3 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
for (let i=0; i<=9; i++){
    variable3 = variables3[i];
    console.log(variable3); 
    if((variable3 <= 9)){
        console.log("Intentando dormir");
    } else{
         console.log("Dormido");
    }
}