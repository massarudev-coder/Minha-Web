// getElementById
let titulo = document.getElementById("titulo");
titulo.innerHTML = "Oeeeeeeeeê";   

//
let listaItem = document.getElementsByClassName("itemLista");
listaItem[0].innerHTML = "Lista 1 - Alterada";


// document.write()
document.write('Hello, World!');

//alert()
// window.alert("teste");

//window.confirm
let resposta = window.confirm("Deseja realmente apagar?");

if (resposta) {
    document.write('<h1>O mar é salgado!</h1>');
    document.write('<p>Este é um parágrafo.</p>');
    document.write('para mais informações, acesse <a href="https://www.google.com">Google</a>.');
 }else{
    document.write('<h1>O mar é doce!</h1>');
    document.write('<p>Este é um parágrafo.</p>');
    document.write('para mais informações, acesse <a href="https://www.google.com">Google</a>.');
 }