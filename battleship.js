// Objeto view

let view = {
  displayMessage(msg) {
    let messageArea = document.getElementById("messageArea");
    messageArea.innerHTML = msg;
  },
  displayHit(location) {
    let cell = document.getElementById(location);
    cell.setAttribute("class", "hit");
  },
  displayMiss(location) {
    let cell = document.getElementById(location);
    cell.setAttribute("class", "miss");
  },
};

// Model

let model = {
  boardSize: 7,
  numShips: 3,
  shipLength: 3,
  shipsSunk: 0,
  ships: [
    { locations: [0, 0, 0], hits: ["", "", ""] },
    { locations: [0, 0, 0], hits: ["", "", ""] },
    { locations: [0, 0, 0], hits: ["", "", ""] },
  ],
  fire(guess) {
    for (let i = 0; i < this.numShips; i++) {
      let ship = this.ships[i];
      let index = ship.locations.indexOf(guess); // Chaining
      if (index >= 0) {
        ship.hits[index] = "hit";
        view.displayHit(guess);
        view.displayMessage("HIT!");
        if (this.isSunk(ship)) {
          view.displayMessage("Hundiste mi barco :c!");
          this.shipsSunk++;
        }
        return true;
      }
    }
    view.displayMiss(guess);
    view.displayMessage("No acertaste :P");
    return false;
  },
  isSunk(ship) {
    return !ship.hits.includes(""); // Si incluye "", retorna true, si no, retorna false
  },
  generateShipLocations() {
    let locations;
    for (let i = 0; i < this.numShips; i++) {
      do {
        locations = this.generateShip();
      } while (this.collision(locations));
      this.ships[i].locations = locations;
    }
  },
  generateShip() {
    let direction = Math.floor(Math.random() * 2);
    let row;
    let col;
    if (direction === 1) {
      // horizontal
      row = Math.floor(Math.random() * this.boardSize);
      col = Math.floor(Math.random() * (this.boardSize - this.shipLength + 1));
    } else {
      // vertical
      row = Math.floor(Math.random() * (this.boardSize - this.shipLength + 1));
      col = Math.floor(Math.random() * this.boardSize);
    }

    let newShipLocations = [];
    for (let i = 0; i < this.shipLength; i++) {
      if (direction === 1) {
        newShipLocations.push(`${row}${col + i}`);
      } else {
        newShipLocations.push(`${row + i}${col}`);
      }
    }
    return newShipLocations;
  },
  collision(locations) {
    for (let i = 0; i < this.numShips; i++) {
      let ship = this.ships[i];
      for (let j = 0; j < locations.length; j++) {
        if (ship.locations.includes(locations[j])) {
          return true;
        }
      }
    }
    return false;
  },
};

// Controlador

let controller = {
  guesses: 0,
  gameOver: false,
  processGuess(guess) {
    if (this.gameOver) {
      view.displayMessage("El juego terminó. ¡Reinicia la página para jugar otra vez!");
      return;
    }
    function parseGuess(guess) {
      const letras = ["A", "B", "C", "D", "E", "F", "G"];
      if (guess === null || guess.length !== 2) {
        alert("Oops, favor de ingresar una letra y un número del tablero.");
      } else {
        let firstChar = guess.charAt(0).toUpperCase();
        let row = letras.indexOf(firstChar);
        let column = guess.charAt(1);
        if (isNaN(column)) {
          alert("Oops, eso no esta en el tablero.");
        } else if (
          row < 0 ||
          row >= model.boardSize ||
          column < 0 ||
          column >= model.boardSize
        ) {
          alert("Oops, eso esta fuera del tablero!");
        } else {
          return row + column;
        }
      }
      return null;
    }
    let location = parseGuess(guess);
    if (location) {
      this.guesses++;
      let hit = model.fire(location);
      if (hit && model.shipsSunk === model.numShips) {
        view.displayMessage(
          `Hundiste todos mis barcos, en ${this.guesses} intentos`
        );
        this.gameOver = true;
      }
    }
  },
};

// Event Handlers

function handleFireButton() {
  let guessInput = document.getElementById("guessInput");
  let guess = guessInput.value;
  controller.processGuess(guess);
  guessInput.value = "";
}

function handleKeyPress(e) {
  if (e.key === "Enter") {
    document.getElementById("fireButton").click();
    e.preventDefault(); // evita comportamiento por defecto
  }
}

// Función Init()

function init() {
  let fireButton = document.getElementById("fireButton");
  fireButton.addEventListener("click", handleFireButton);

  let guessInput = document.getElementById("guessInput");
  guessInput.addEventListener("keypress", handleKeyPress);

  model.generateShipLocations();
}

window.onload = init;
