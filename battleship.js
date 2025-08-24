// Declarar variables
let location1 = Math.floor(Math.random() * 5); //Para que no se pase del 4.999...
let location2 = location1 + 1;
let location3 = location2 + 1;

let guess;
let hits = 0;
let guesses = 0;

let isSunk = false;

// lógica

while (isSunk == false) {
  guess = prompt("Listo?, Apuntar y Disparar! (Ingresa un número entre 0-6:");
  if (guess < 0 || guess > 6) {
    alert("Por favor ingresar un número de celda válido!");
  } else {
    guesses += 1;

    if (guess == location1 || guess == location2 || guess == location3) {
      hits += 1;
      alert("Me alcanzaste!");

      if (hits == 3) {
        isSunk = true;
        alert("Hundiste mi barquito... :c");
      }
    } else {
      alert("No me diste!");
    }
  }
}

let stats =
  "Te tomó " +
  guesses +
  " intentos para hundir mi barquito, lo cual" +
  " significa que tu exactitud de disparo fue del " +
  (3 / guesses) * 100 +
  "%";

alert(stats);
