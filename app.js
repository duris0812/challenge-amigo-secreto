// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];


function agregarAmigo() {
  const input = document.getElementById("amigo");
  const nombre = input.value.trim(); 
  const lista = document.getElementById("listaAmigos");

  if (nombre === "") {
    alert("Por favor ingresa un nombre válido");
    return;
  }

  amigos.push(nombre);

  const li = document.createElement("li");
  li.textContent = nombre;
  lista.appendChild(li);

  input.value = "";
}

function sortearAmigo() {
  const resultado = document.getElementById("resultado");


  if (amigos.length === 0) {
    resultado.textContent = "No hay nombres en la lista para sortear.";
    return;
  }

  const indice = Math.floor(Math.random() * amigos.length);
  const amigoSorteado = amigos[indice];

  resultado.textContent = `🎉 El amigo secreto es: ${amigoSorteado}`;
}
