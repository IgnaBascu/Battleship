# Batalla Naval - Juego en JavaScript

Este es un juego de Batalla Naval simple implementado en HTML, CSS y JavaScript puro.

<img width="1084" height="907" alt="image" src="https://github.com/user-attachments/assets/d10f8b71-2d0a-458a-a918-3e6bae3fefe0" />

## Cómo jugar

1. Abre el archivo `index.html` en tu navegador.
2. Escribe la coordenada de tu disparo en el campo de texto (por ejemplo, `A3`, `C5`).
   - Las filas van de `A` a `G`.
   - Las columnas van de `0` a `6`.
3. Presiona **Enter** o haz clic en el botón **Disparar**.
4. El juego te mostrará:
   - `"HIT!"` si acertaste un barco.
   - `"No acertaste :P"` si fallaste.
   - `"Hundiste mi barco :c!"` si hundiste un barco completo.
5. El juego termina cuando hundes los 3 barcos.
6. Actualiza la página para reiniciar el juego.

## Cómo funciona

- `view` maneja la interfaz: muestra mensajes y pinta las celdas como `hit` o `miss`.
- `model` maneja los datos del juego: tablero, barcos, disparos, y generación de posiciones aleatorias.
- `controller` recibe los inputs del usuario, valida las coordenadas, llama al `model` y actualiza la `view`.
- `init()` conecta los eventos y genera las posiciones iniciales de los barcos.

## Requisitos

- Navegador moderno con soporte para JavaScript.
- HTML y CSS básicos para mostrar el tablero y los mensajes.
