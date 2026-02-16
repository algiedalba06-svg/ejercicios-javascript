function pares(arreglo){

  return arreglo.filter(n => n % 2 === 0);

}

console.log(pares([1,2,3,4,5,6]));
console.log(pares([]));
