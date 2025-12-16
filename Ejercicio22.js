//Usa un for para remplazar todas las comidas que no sean veganas con las frutas del array de frutas. 
// Recuerda no usar frutas duplicadas. Finalmente, imprime el array resultante.

const fruits = ["Strawberry", "Banana", "Orange", "Apple"];
const foodSchedule = [
  { name: "Heura", isVegan: true },
  { name: "Salmon", isVegan: false },
  { name: "Tofu", isVegan: true },
  { name: "Burger", isVegan: false },
  { name: "Rice", isVegan: true },
  { name: "Pasta", isVegan: true },
];
const foodEnd = [];
let comida = "";
for (let i = 0; i < foodSchedule.length; i++) {
    comida = foodSchedule[i];
    if (comida.isVegan==false) { 
    let fruta1 = "";
    let fruta2 = "";
        for (let j = fruits.length; j > 0 ; j--) {
            fruta1 = fruits[j];
            fruta2 = fruits[j-1];
            foodEnd.includes(fruta1);
            if (!foodEnd.includes(fruta2)) {
                comida.name = fruta2; 
            }   
            // }else{
            //     comida.name = fruits[j+1];    
            // }
            // console.log(comida.name);
            comida.isVegan = true;
            // if (foodEnd.includes(comida.name)) {
            //     for (let k = fruits.length; k > 0; k--) {
            //         fruta = fruits[k];
            //         comida.name = fruta;
            //         console.log("Entró: " + comida.name);
            //     }foodEnd.push(comida);    
            // }
            
        }foodEnd.push(comida); 
    } else{ 
        foodEnd.push(comida); 
    }           
}
console.log(foodEnd);