let varA = 'A'; // B
let varB = 'B'; // C
let varC = 'C'; // A
let varD; // quarda o valor de varA

// Recebendo os valores como referencia
varD = varA;
varA = varB;
varB = varC;
varC = varD;

console.log(varA, varB, varC);
