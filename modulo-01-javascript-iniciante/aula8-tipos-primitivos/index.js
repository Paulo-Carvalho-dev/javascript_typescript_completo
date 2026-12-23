// Tipos primitivos, number, underfined, null, booleano

// String
const nome = 'Paulo';
const nome1 = "Paulo"; 
const nome2 = `Paulo`; 

console.log(nome);
console.log(nome1);
console.log(nome2);

// Number (float e int) todos são number
const num1 = 123;
const num2 = 15.5;

console.log(num1);
console.log(num2);

// declarando uma variável sem valor.
let nomeAluno; // underfined - Não aponta para nenhum local na memória.
let sobrenomeAluno = null; ;// nulo - Não aponta para nenhum local na memória.

// Booleano lógico
const aprovado = true; // booleano = true ou false - (lógico)

// check os tipos das variáveis
console.log(typeof num1, num1);
console.log(typeof num2, num2);
console.log(typeof nomeAluno, nomeAluno);
console.log(typeof aprovado, aprovado);

// copiando valor da variável
let a = 10;
let b = a;
console.log(a, b); // 10, 10

a = 15; // alterado o valor de 'a'
console.log(a, b); // 15, 10
