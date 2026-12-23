// Substitua os valores da frase.
// Paulo Carvalho tem 30 anos, pesa 84 kg
// tem 1.8 de altura e seu IMC é de 25.92595565544

const nome = 'Paulo';
const sobrenome = 'Carvalho';
const idade = 37;
let anoDeNacimento = 1989;
const peso = 94;
const alturaEmM = 1.80;
let imc = peso / (alturaEmM * alturaEmM);

console.log(`${nome} ${sobrenome} tem ${idade} anos, pesa ${peso} Kg`);
console.log(`${nome} ${sobrenome} nasceu em ${anoDeNacimento}`);
console.log(`tem ${alturaEmM} altura e seu imc é de ${imc}`);
