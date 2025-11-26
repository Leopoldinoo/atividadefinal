let arara = "A arara azul voa baixo.";
let quantidade = 0;

for (let index = 0; index < arara.length; index++) {
  if(arara[index] === "a" || arara[index] === "A") quantidade++;
}

console.log(quantidade);