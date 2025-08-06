// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let listaAmigos = [];

function agregarAmigo() {
    let nombreAmigo = document.getElementById('amigo').value;
    if (nombreAmigo == "") {
        alert("ingresa un nombre");
        return;
    }else{
        listaAmigos.push(nombreAmigo);
        document.getElementById('amigo').value = "";
        actualizarListaAmigos();
    }
}

function actualizarListaAmigos() {
    let mostrarAmigo = document.getElementById('listaAmigos');
    mostrarAmigo.innerHTML = "";
    for (const amigo of listaAmigos) {
        let elemento = document.createElement('li');
        elemento.textContent = amigo;
        mostrarAmigo.appendChild(elemento);
    }
}