let nomes = [
  {nome: "Ana", idade: 14},
  {nome: "Leo", idade: 18},
  {nome: "Nina", idade: 13}
];

let n = nomes.filter(nome => nome.idade >= 18);

console.log(n);