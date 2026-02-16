function numeroDeAes(texto){

  let contador = 0;

  for(let letra of texto)
    if(letra === "a") contador++;

  return contador;

}

console.log(numeroDeAes("abracadabra"));
console.log(numeroDeAes("etinol"));
console.log(numeroDeAes(""));
