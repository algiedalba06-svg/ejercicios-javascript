function palabrasANumeros(arreglo){

  const palabras = ["cero","uno","dos","tres","cuatro","cinco","seis","siete","ocho","nueve"];

  return arreglo.map(p => {

    let index = palabras.indexOf(p);

    return index === -1 ? -1 : index;

  });

}

console.log(palabrasANumeros(["cero","uno","dos","tres","what?","cuatro"]));
console.log(palabrasANumeros(["cinco","seis","siete","ocho","nueve"]));
