function numAsteriscos(arreglo){

  let contador = 0;

  for(let e of arreglo)
    if(e === "*") contador++;

  return contador;

}

console.log(numAsteriscos(['', '*', '', '*']));
console.log(numAsteriscos(['*', '*', '*']));
console.log(numAsteriscos([]));
