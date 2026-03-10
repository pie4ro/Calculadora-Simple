function agregar(valor){
    document.getElementById("pantalla").value += valor;
}

function borrar(){
    document.getElementById("pantalla").value = "";
}

function calcular(){

    let pantalla = document.getElementById("pantalla");
    let operacion = pantalla.value;

    try{
        let resultado = eval(operacion);
        pantalla.value = resultado;

        guardarHistorial(operacion + " = " + resultado);

    }
    catch{
        pantalla.value = "Error";
    }

}

function guardarHistorial(texto){

    let lista = document.getElementById("listaHistorial");

    let item = document.createElement("li");
    item.textContent = texto;

    lista.prepend(item);

}

function borrarHistorial(){

    document.getElementById("listaHistorial").innerHTML = "";

}

function raiz(){

    let pantalla = document.getElementById("pantalla");

    try{
        pantalla.value = Math.sqrt(pantalla.value);
    }
    catch{
        pantalla.value = "Error";
    }

}

function mostrarEspeciales(){

    let especiales = document.getElementById("especiales");

    if(especiales.style.display === "none" || especiales.style.display === ""){
        especiales.style.display = "grid";
    }else{
        especiales.style.display = "none";
    }

}
