function password(texto){

  return texto
  .toLowerCase()
  .replaceAll(" ", "")
  .replaceAll("a","4")
  .replaceAll("e","3")
  .replaceAll("i","1")
  .replaceAll("o","0");

}

console.log(password("hola"));
console.log(password("esta es una prueba"));
console.log(password(""));
