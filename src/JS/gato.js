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
const vicsX = document.getElementById("vics0");
const vics0 = document.getElementById("vicsX");
const casilla = document.querySelectorAll(".gato");
const restart = document.getElementById("restart");
const STORAGE_KEY = "estadisticasGato"
const estadisticas = obtenerEstadisticas();
let turno = "❤️"; // Empieza el jugador
let contadorVictoriasX = JSON.parse(localStorage.getItem("vics0")) || 0
vicsX.textContent = contadorVictoriasX;
let contadorVictorias0 = JSON.parse(localStorage.getItem("vicsX")) || 0
vics0.textContent = contadorVictorias0;

const mostrarGanador = document.getElementById("mostrarGanador")

//obteniendo los elementos del boton inicio y reinicio
document.getElementById("start").addEventListener("click", function () {
  reiniciarJuego(); // Limpia el juego y variables
  inicio();         // permite los movimientos
  juegoActivo = true; // inicia el juego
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
      if (turno === "❤️") {
        casilla.textContent = "❤️";
        validaGanador(); // Solo aquí
        turno = "✖️";
        setTimeout(() => {
          movCirculo();
        }, 500);
      }
    });
  });
}

//funciones del juego en si y el AI
function movCirculo() {
  validaGanador(); // Ejecuta la función correctamente
  const casillasVacias = arregloGato.filter(c => c.textContent === "");
  if (casillasVacias.length === 0 || !juegoActivo) return;
  const movRandom = Math.floor(Math.random() * casillasVacias.length);
  casillasVacias[movRandom].textContent = "✖️";
  turno = "❤️"; // Vuelve el turno al jugador humano
  validaGanador(); // Ejecuta la función correctamente
}

function validaGanador() {
  const empate = arregloGato.every(c => c.textContent !== "");
  if (empate && juegoActivo) {
    alert("ꍟꁒꉣꋫ꓅ꍟ");
    setTimeout(() => {
      arregloGato.forEach((casilla) => casilla.textContent = "");
    }, 500);
    juegoActivo = false;
    return;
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
        JSON.stringify(localStorage.setItem("vics0", contadorVictoriasX))
        vicsX.textContent = contadorVictoriasX
        
      }
      if (arregloGato[pos1].textContent == "✖️") {
        contadorVictorias0++
        JSON.stringify(localStorage.setItem("vicsX", contadorVictorias0))
        vics0.textContent = contadorVictorias0
        return true
      }

    }
  }
}
function obtenerEstadisticas() {
  try {
    const statsGuardadas = localStorage.getItem(STORAGE_KEY);
    if (statsGuardadas) {
      return JSON.parse(statsGuardadas)
    }
    return {jugador: 0, vics0: 0, empates: 0}
  } catch (error) {
    console.warn("Error leyendo estadisticas");
    return {jugador: 0, vics0: 0, empates: 0}
  }
}

function guardarEstadisticas() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(estadisticas))
  } catch (error) {
    console.error("Error guardando estadisticas:", error);
  }
}

function resetStatus() {
localStorage.clear()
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

let ganador = ["O", "", "X", "O", "X", "", "O", "", "X"];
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

  vicsX.textContent = 0
  vics0.textContent = 0
}
validaGanador();
window.resetStatus = resetStatus
