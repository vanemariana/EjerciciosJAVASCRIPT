//Completa la función que tomando dos números como argumento devuelva el más alto.
function getMaxNumber(numberOne , numberTwo) {
    let numberAlto;
  if (numberOne > numberTwo) {
    numberAlto = numberOne;
    console.log("El número más alto es: " + numberAlto);
  }else if(numberTwo > numberOne){
    numberAlto = numberTwo;
    console.log("El número más alto es: " + numberAlto);
    }
    else{
        console.log("Son números iguales" + numberOne);
    }
}

getMaxNumber(1, 8);