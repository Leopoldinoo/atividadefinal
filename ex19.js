let numeros = [10,5,8,12]

const soma = numeros.reduce((acumulador, atual) => acumulador + atual,0)

const media = Math.floor(soma / numeros.length)

const resultado = numeros.filter(numero => numero >= media)
console.log(res);
