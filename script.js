let nome = "Gabriel";
let idade = 29;
let statusMat = false;

console.log("Nome: " +  nome);
console.log("idade: " + idade);
console.log("Status Matrícula: " + (statusMat ? "ATIVO" : "INATIVO"));

let nomes = ["Gabriel", "João", "Maria", "Ana"];
         //  [  0,         1,      2     , 3]
// console.log(nomes);
// console.log(nomes[0]);
// console.log(nomes[1]);
// console.log(nomes[2]);
// console.log(nomes[3]);

for (let i = 0; i < nomes.length; i++){
    console.log(nomes[i]);
}