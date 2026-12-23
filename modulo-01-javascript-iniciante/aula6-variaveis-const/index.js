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
const primeiroNumero = 5;
const segundoNumero = 10;

const conta = primeiroNumero * segundoNumero
console.log(conta)
