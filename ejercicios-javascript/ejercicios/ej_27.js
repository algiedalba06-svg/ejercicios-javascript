function numerosAPalabras(arreglo){

  const palabras = ["cero","uno","dos","tres","cuatro","cinco","seis","siete","ocho","nueve"];

  return arreglo.map(n => palabras[n]);

}

console.log(numerosAPalabras([0,1,2,3,4]));
console.log(numerosAPalabras([5,6,7,8,9]));
