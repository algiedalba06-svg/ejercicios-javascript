function distancia(a, b){

  let contador = 0;

  for(let i=0; i<a.length; i++)
    if(a[i] !== b[i]) contador++;

  return contador;

}

console.log(distancia("hola","hola"));
console.log(distancia("sol","tol"));
console.log(distancia("carro","correr"));
