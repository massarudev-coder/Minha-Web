// =========================================
// Inserindo dados no Array
//==========================================

let array = [];

for(let i=0; i < 5; i++){
    let nome = prompt(`Informe o ${i+1}º nome: `);
    // Inserindo no array
    array.push(nome);


}

//==========================================
// Mostrando o array
//==========================================

// document.write("Array em ordem crescente: ");
// for(let i=0; i < array.length; i++){
//     document.write(array[i] + ", ");

// }

//============================================
// Inserindo dados no inicio do array
//============================================
 let novaFruta = ["maçã", "banana", "laranja", "uva", "abacaxi"];
 array.unshift("novaFruta");
