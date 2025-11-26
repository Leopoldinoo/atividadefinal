const prompt = require ('prompt-sync')({sigint: true});

const senha = prompt("Digite a senha: ");

if(senha.length >= 6){
  console.log("Senha Forte")
}else{
  console.log("Senha Fraca");
};
