function capitalizar(texto){

  let palabras = texto.split(" ");

  let resultado = palabras.map(p =>
    p.charAt(0).toUpperCase() + p.slice(1)
  );

  return resultado.join(" ");

}

console.log(capitalizar("hola mundo"));
console.log(capitalizar("make it real"));
console.log(capitalizar(""));
