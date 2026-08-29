function mostrarResultado(r){
    let div  = document.getElementById("div-resultado");
    let p = document.getElementById("p-resultado");
    p.innerHTML = 'Resultado: ' + r;
}

    // somar os números
function somar(a, b){
    return a + b;

}


function verificarNUMEROS(){
    // coletar os números
    let n1 = parseInt(document.getElementById("idn1").value);
    let n2 = parseInt(document.getElementById("idn2").value);

    let result = somar(n1, n2);
    mostrarResultado(result);


    // mostrar resultado
}
