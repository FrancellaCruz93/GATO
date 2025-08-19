/*
Tiene que llamar a TODOS los ids con una variable, usando el document.getElementById("0")

Cuando ya estén todas las variables, tiene que hacer un arreglo que contenga todas estas variables
*/
let turno = "❤️"; // Empieza el jugador

const gato0 = document.getElementById("0")
const gato1 = document.getElementById("1");
const gato2 = document.getElementById("2");
const gato3 = document.getElementById("3");
const gato4 = document.getElementById("4");
const gato5 = document.getElementById("5");
const gato6 = document.getElementById("6");
const gato7 = document.getElementById("7");
const gato8 = document.getElementById("8");

const casilla = document.querySelectorAll(".gato")

const mostrarGanador = document.getElementById("mostrarGanador")

let juegoActivo = true;

document.getElementById("start").addEventListener("click", function () {
  inicio()
})
document.getElementById("restart").addEventListener("click", () => {
  reiniciarJuego();
});


const arregloGato = [gato0, gato1, gato2, gato3, gato4, gato5, gato6, gato7, gato8]


function inicio() {
  movimientos()
}

function movimientos() {
  arregloGato.forEach((casilla) => {
    casilla.addEventListener("click", () => {
      if (!juegoActivo || casilla.textContent !== "") return;

      if (turno === "❤️") {
        casilla.textContent = "❤️";
        buscarResultado();
        turno = "✖️";

        setTimeout(() => {
          movCirculo();
        }, 500);
      }
    });
  });
}


function movCirculo() {
  const casillasVacias = arregloGato.filter(c => c.textContent === "");
  if (casillasVacias.length === 0 || !juegoActivo) return;

  const movRandom = Math.floor(Math.random() * casillasVacias.length);
  casillasVacias[movRandom].textContent = "✖️";

  buscarResultado();
  turno = "❤️"; // Vuelve el turno al jugador humano
}


function buscarResultado() {
  const estadoTablero = arregloGato.map(casilla => casilla.textContent);

  const hayGanador = casillaGanadora.some(combinacion => {
    const [a, b, c] = combinacion;
    return (
      estadoTablero[a] !== "" &&
      estadoTablero[a] === estadoTablero[b] &&
      estadoTablero[a] === estadoTablero[c]
    );
  });

  if (hayGanador) {
    juegoActivo = false;

    setTimeout(() => {
      alert("¡Hay un ganador!");
      reiniciarJuego();
    }, 300);
  }
}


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

let ganador = ["X", "", "O", "X", "O", "", "X", "", "O"];
function checkWinner(player) {
  return casillaGanadora.some(combinacion => {
    return combinacion.every(index => ganador[index] === player);
  });
}

function reiniciarJuego() {
  arregloGato.forEach(casilla => casilla.textContent = "");
  juegoActivo = true;
  turno = "❤️";
}

