function max(arreglo){

  let mayor = arreglo[0];

  for(let numero of arreglo)
    if(numero > mayor) mayor = numero;

  return mayor;

}

console.log(max([3,9,6]));
console.log(max([67,35,54,26]));
console.log(max([5,9,2,4,5,7]));
