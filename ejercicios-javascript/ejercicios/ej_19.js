function min(arreglo){

  let menor = arreglo[0];

  for(let numero of arreglo)
    if(numero < menor) menor = numero;

  return menor;

}

console.log(min([3,9,6]));
console.log(min([67,35,54,26]));
console.log(min([5,9,2,4,5,7]));
