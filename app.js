// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let listaAmigos = [];

function agregarAmigo() {
    let nombreAmigo = document.getElementById('amigo').value;
    if (nombreAmigo == "") {
        alert("ingresa un nombre");
        return;
    }else{
        listaAmigos.push(nombreAmigo);
        let mostrarAmigo = document.getElementById('listaAmigos');
        mostrarAmigo.innerHTML = listaAmigos;
        document.getElementById('amigo').value = "";
    }
}