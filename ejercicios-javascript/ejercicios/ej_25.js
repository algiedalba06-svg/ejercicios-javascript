function terminanConS(arreglo){

  return arreglo.filter(
    p => p.toLowerCase().endsWith("s")
  );

}

console.log(terminanConS(["pruebas","arroz","árbol","tokens"]));
console.log(terminanConS(["beta","delta","gama"]));
console.log(terminanConS([]));
