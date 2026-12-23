// Solicitando ao Úsuario que digite algo
let num1 = prompt('Digite um número.');
let num2 = prompt('Digite outro número.');

// Fazendo a coerção de tipos
num1 = parseFloat(num1);
num2 = parseFloat(num2);

// alert('O resultado da sua conta foi: ' + soma);

// formato mais moderno
alert(`O resultado da sua conta foi: ${num1 + num2}`);
