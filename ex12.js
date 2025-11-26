const prompt = require('prompt-sync')({sigint: true});

let notas = [9,8,6,10];


notas = Number(prompt("Digite a sua nota: "))

if(notas >= 9){
  console.log("Você teve a nota A");
}

else if(notas >=7 && notas <= 8){
  console.log("Você teve a nota B");
}

else if(notas < 7){
  console.log("Você teve a nota C");
};
