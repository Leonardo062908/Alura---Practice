//Praticando condicionais - IF e ELSE
//Definir um fluxo para somar ou multiplicar dois numeros, usando IF e ELSE

const num1 = 2;
const num2 = 4;
const operacao = 'soma';

if (operacao === 'soma') {
    console.log(`O resultado da soma é: ${num1 + num2}`);
}
else if (operacao === 'multiplicacao') {
    console.log(`O resultado da multiplicação é: ${num1 * num2}`);
} else {
    console.log('Operação não identificada');
}

//Localizar o nível de bônus de acordo com a faixa salarial
//ex: R$ 11000 e acima: 3% de bônus
//    R$ 10999 a acima: 5% de bônus
//    R$ 6999 a acima: 7% de bônus
//    R$ 3999 p  acima: 9% de bônus
const salario = 7000;

if (salario >= 11000) {
    console.log('Bônus de 3%');
} else if (salario >= 7000) {
    console.log('Bônus de 5%');
} else if (salario >= 4000) {
    console.log('Bônus de 7%');
} else {
    console.log('Bônus de 9%'); 
}
