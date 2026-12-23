// Reservando o valor da variável
let nomeCompleto; // declarada mais nao utilizada
console.log(nomeCompleto); // sem valor até o momento
nomeCompleto = 'Paulo Carvalho'; // Inicianlizando a variável
console.log(nomeCompleto); // com valor

let nome = 'Hercules'; // String

console.log(nome, 'nasceu em 1984.');
console.log('Em 2000', nome, 'conheceu Maria.');
console.log(nome, 'casou-se com Maria em 2012.');
console.log('Maria teve 1 filho com', nome, 'em 2015.');
console.log('O filho de', nome, 'se chama Eduardo.');

// Regras para criação de variáveis

// 1. Não podemos criar variável com palavra reservada.
// 2. Variáveis precisam ter nomes significativos
let n = 'João'; // Má pratica.
console.log(n);
// 3. Não podemos começar o nome de variável com número ex: '1nome'
// 4. Não podem conter espaços ou traços 'nome cliente', 'nome-completo', 'nome_completo'
// 5. Utilizamos camelCase para nome de variáveis
// 6. Case-sensitive.
let nomeCliente = 'Paulo';
let nomecliente = 'Carvalho';

console.log(nomeCliente, nomecliente);
// 7. Não podemos redeclarar variáveis com let
let outroNome = 'Davi';
outroNome = 'Pedro';

console.log(outroNome)
// 8. Não utilize 'var' utilize 'let'