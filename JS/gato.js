let turno = "❤️"; // Empieza el jugador
//obteniendo los elememntos del div
const gato0 = document.getElementById("0")
const gato1 = document.getElementById("1");
const gato2 = document.getElementById("2");
const gato3 = document.getElementById("3");
const gato4 = document.getElementById("4");
const gato5 = document.getElementById("5");
const gato6 = document.getElementById("6");
const gato7 = document.getElementById("7");
const gato8 = document.getElementById("8");
const vicsX = document.getElementById("vicsX")
const vics0 = document.getElementById("vics0")
const casilla = document.querySelectorAll(".gato")
const restart = document.getElementById("restart")

let contadorVictoriasX = localStorage.getItem("vicsX") || 0
vicsX.textContent = contadorVictoriasX;
let contadorVictorias0 = localStorage.getItem("vics0") || 0
vics0.textContent = contadorVictorias0;

const mostrarGanador = document.getElementById("mostrarGanador")

//obteniendo los elementos del boton inicio y reinicio
document.getElementById("start").addEventListener("click", function () {
  inicio()
})
document.getElementById("restart").addEventListener("click", () => {
  reiniciarJuego();
});
// variables
let juegoActivo = true;
const arregloGato = [gato0, gato1, gato2, gato3, gato4, gato5, gato6, gato7, gato8]

//funciones:
function inicio() {
  movimientos() // del inicio
}
//movimientos de ❤️ y ✖️
function movimientos() {
  arregloGato.forEach((casilla) => {
    casilla.addEventListener("click", () => {
      if (!juegoActivo || casilla.textContent !== "") return;
      validaGanador
      if (turno === "❤️") {
        casilla.textContent = "❤️";
        validaGanador
        turno = "✖️";

        setTimeout(() => {
          movCirculo();
        }, 500);

      }
      validaGanador;
    });
  });
}

//funciones del juego en si y el AI
function movCirculo() {
  validaGanador()
  const casillasVacias = arregloGato.filter(c => c.textContent === "");
  if (casillasVacias.length === 0 || !juegoActivo) return;
  const movRandom = Math.floor(Math.random() * casillasVacias.length);
  casillasVacias[movRandom].textContent = "✖️";
  turno = "❤️"; // Vuelve el turno al jugador humano
  validaGanador()
}

function validaGanador() {
  const empate = arregloGato.every(c => c.textContent !== "");
  if (empate && juegoActivo) {

    arregloGato.textContent = alert("ꍟꁒꉣꋫ꓅ꍟ")

  }
//LOCAL STORGE Y alerts
  for (let index = 0; index < casillaGanadora.length; index++) {
    const [pos1, pos2, pos3] = casillaGanadora[index]
    if (arregloGato[pos1].textContent != "" && arregloGato[pos1].textContent === arregloGato[pos2].textContent && arregloGato[pos1].textContent === arregloGato[pos3].textContent) {
      alert("ꁍꋫꁹꋫꌚ꓅ꍟ " + arregloGato[pos1].textContent)
      setTimeout(() => {
          arregloGato.forEach((casilla)=>casilla.textContent="")
        }, 500);
      juegoActivo = false
      if (arregloGato[pos1].textContent == "❤️") {
        contadorVictoriasX++
        localStorage.setItem("vicsX", contadorVictoriasX)
        vicsX.textContent = contadorVictoriasX
        
      }
      if (arregloGato[pos1].textContent == "✖️") {
        contadorVictorias0++
        localStorage.setItem("vics0", contadorVictorias0)
        vics0.textContent = contadorVictorias0
        return true
      }
    }
  }
}
//Casillas ganadoras y sus posiciones
const casillaGanadora = [
  // Horizontales
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],

  // Verticales
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],

  // Diagonales
  [0, 4, 8],
  [2, 4, 6]
];

//?????

let ganador = ["X", "", "O", "X", "O", "", "X", "", "O"];
function checkWinner(player) {
  return casillaGanadora.some(combinacion => {
    return combinacion.every(index => ganador[index] === player);
  });
}
//reiniciar juego
function reiniciarJuego() {
  arregloGato.forEach(casilla => casilla.textContent = "");
  juegoActivo = true;
  turno = "❤️";
  localStorage.clear()
  vicsX.textContent = 0
  vics0.textContent = 0
}
validaGanador();