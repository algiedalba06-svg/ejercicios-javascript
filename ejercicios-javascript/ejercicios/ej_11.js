function sumarArreglo(arreglo){

  let suma = 0;

  for(let numero of arreglo)
    suma += numero;

  return suma;

}

console.log(sumarArreglo([3, 1, 2]));
console.log(sumarArreglo([1,2,3,4,5,6,7,8,9,10]));
console.log(sumarArreglo([]));
