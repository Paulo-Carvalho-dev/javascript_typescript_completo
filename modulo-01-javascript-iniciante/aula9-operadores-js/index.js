/**
 * Operadores aritméticos
 * 
 * + Adiçãoo / Concatenação (- / *)
 * ** Potenciação
 * % Resto da divisão
 * 
 * Ordem de precedencia dos operadores.
 * 1. ()
 * 2. **
 * 3. * / %
 * 4. + -
 */

const num1 = 5;
const num2 = 2;
const num3 = '5';
const num4 = 10

console.log(num1 + num2);
// console.log(num2 + num3); Concatenando.
console.log(num1 ** num2);
console.log(num1 % num2);
console.log((num1 + num2) * num4); // alterando a precedencia. ()
console.log('TESTE', num1 + num3)

// Exemplo para melhor entender
let contador = 2;
// const passo = 5;
// Incremento
// contador++;
// contador++;
// ++contador;
// ++contador;
// PÓS
// console.log(contador++);
// console.log(contador);
// PRÉ
//console.log(++contador);

// Decreento
//console.log(--contador)

// contador = contador + passo;
// console.log(contador);
// contador = contador + passo;
// console.log(contador);
// contador = contador + passo;
// console.log(contador);


// contador += passo;
// console.log(contador);

// Operadores de atribuição
//contador *= 10;
contador **= 10;
console.log(contador);

// NaN - Not a Number
// coerção de tipo
const var1 = 10;
const var2 = 'Ola';
// const var3 = parseInt('5'); parseInt(inteiros)
// const var3 = parseFloat('5.2'); // parseFloat (Decimais)
const var3 = Number('5.2');

console.log(var1 * var2); // NaN
console.log(var1 * var3); // passa ele tenta resolver o problema
console.log(var1 + var3);
console.log(typeof var3, var3);
