let valores = [5,12,3,18,7];

let valor = valores.filter(v => {
  if(v >= 10){
    return v;
  }
});

console.log(valor);