function numeroDeCaracteres(texto, caracter){

  let contador = 0;

  for(let letra of texto)
    if(letra === caracter) contador++;

  return contador;

}

console.log(numeroDeCaracteres("Hola Mundo", "o"));
console.log(numeroDeCaracteres("MMMMM", "m"));
console.log(numeroDeCaracteres("eeee", "e"));
