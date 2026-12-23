// 1. Não podemos criar constantes com palavra reservada.
// 2. Constantes precisam ter nomes significativos
// 3. Não podemos começar o nome de constantes com número ex: '1nome'
// 4. Não podem conter espaços ou traços 'nome cliente', 'nome-completo', 'nome_completo'
// 5. Utilizamos camelCase para nome de variáveis
// 6. Case-sensitive.
// 7. Não podemos modificar o valor de uma constantes.
// 8. NÃO UTILIZE VAR UTILIZE CONST.

const nome = 'João'; // Constantes sempre precisam ser inicializadas.
console.log(nome);
// nome = 'Pedro'; - não pode ser feito

// Operador primera calculo em JS
// + - * /
// String = Texto | Number = Número
const primeiroNumero ='5'; // Number
const segundoNumero = 10;

const resultado = primeiroNumero * segundoNumero;
const resultadoDuplicado = resultado * 2;
const resultadoTriplicado = resultado * 3;
// Cuidado o perdemos o valor do resultadoQuadriplicado
let resultadoQuadriplicado = resultado * 4;
resultadoQuadriplicado = resultadoQuadriplicado + 10;

console.log(resultado);
console.log(resultadoDuplicado);
console.log(resultadoTriplicado);
console.log(resultadoQuadriplicado);

// console.log(typeof primeiroNumero);

console.log(primeiroNumero + segundoNumero); // concatenação
console.log(typeof (primeiroNumero + segundoNumero));
