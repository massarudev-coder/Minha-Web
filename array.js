// ========================
// Inserindo dados no Array
// ========================

let array = ["Maca", "Banana", "Mamao", "Uva"];

// for(let i=0; i < 5; i++){
//     let nome = prompt(`Informe o ${i+1}º nome: `);
//     // inserindo no array
//     array.push(nome);
// }

// ============================
// Inserindo dados no início do array
// ============================

let novaFruta = "Manga";
// array.unshift(novaFruta);

// ============================
// Retirando dados do final do array
// ============================

// array.pop();


// ============================
// Retirando dados do início do array
// ============================

// array.shift();






// ============================
// Retirando elemento específico do array
// ============================
let itemRetirar = "Mamao";
let indiceItemRetirar = array.indexOf(itemRetirar); //1


array.splice(indiceItemRetirar, (array.length - indiceItemRetirar)); //1ºparâmetro: índice para retirar ;  2º parâmetro: quantos itens retirar a partir do índice informado



// ============================
// Mostrando o array
// ============================

document.write("Array em ordem crescente: ");
for(let i=0; i < array.length; i++){
    document.write(array[i] + " | ");
}