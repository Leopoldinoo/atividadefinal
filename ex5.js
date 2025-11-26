let notas = [8,6,7];

let total = 0;

for (let i = 0; i < notas.length; i++) {
  total += notas[i];
}

let media = total / 3;

if(media >= 6){
  console.log(`Você foi aprovado com: ${media}`);
}

else{
  console.log(`Você foi reprovado com: ${media}`);
};