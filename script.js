let nome = "Fernando";
let sobrenome = "Massaru";
let idade = 17;
let statusMat = false;

console.log("Nome: " +  nome);
console.log("idade: " + idade);
console.log("Status Matrícula: " + (statusMat ? "ATIVO" : "INATIVO"));

let nomes = ["Fernando", "João", "Maria", "Ana"];
         //  [  0,         1,      2     , 3]
// console.log(nomes);
// console.log(nomes[0]);
// console.log(nomes[1]);
// console.log(nomes[2]);
// console.log(nomes[3]);

for (let i = 0; i < nomes.length; i++){
    console.log(nomes[i]);
}

let saldo = 2;
let pix = 10;

console.log("Saldo atual: " + saldo);
saldo = saldo + pix;

console.log(`Olá, meu nome é ${nome}, tenho ${idade} anos e meu saldo atual é de R$${saldo}.`);

let NomeCompleto =  `${nome} ${sobrenome}`
console.log(NomeCompleto);

let base =10;
let altura =5;
let area = (base * altura) / 2;
console.log(`A área do triângulo é ${area} , sendo que a base é ${base} e a altura é ${altura}.`);
