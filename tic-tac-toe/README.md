# Tic Tac Toe

Este proyecto es una implementación del clásico juego Tic Tac Toe (Tres en Raya) en una página web. El juego permite a dos jugadores alternar turnos para marcar sus símbolos (X y O) en una cuadrícula de 3x3. El objetivo es ser el primero en alinear tres de sus símbolos en una fila, columna o diagonal.

## Estructura del Proyecto

El proyecto tiene la siguiente estructura de archivos:

- `index.html`: Este archivo es la página principal del juego Tic Tac Toe. Contiene la estructura HTML y enlaza los archivos CSS y JavaScript.
  
- `css/style.css`: Este archivo contiene el código CSS que define el estilo de los elementos en la página, incluyendo el tamaño de los botones y el diseño de la tabla.
  
- `js/main.js`: Este archivo contiene el código JavaScript que maneja la lógica del juego. Incluye funciones para gestionar los turnos de los jugadores, verificar el ganador, deshabilitar el tablero y reiniciar el juego. Las funciones principales son:
  - `turno(button)`: Maneja el turno de los jugadores y actualiza el estado del juego.
  - `verificador()`: Verifica si hay un ganador o un empate.
  - `deshabilitarTablero()`: Deshabilita todos los botones del tablero.
  - `reiniciar()`: Reinicia el juego y restablece el estado inicial.

## Cómo Jugar

1. Abre el archivo `index.html` en un navegador web.
2. Dos jugadores se turnan para hacer clic en los botones de la cuadrícula.
3. El juego termina cuando un jugador alinea tres de sus símbolos o cuando todos los espacios están ocupados, resultando en un empate.
4. Puedes reiniciar el juego haciendo clic en el botón "Reiniciar".

## Requisitos

- Un navegador web moderno.
- Conexión a Internet (opcional, solo si se desea cargar recursos externos).

## Contribuciones

Las contribuciones son bienvenidas. Si deseas mejorar el juego, siéntete libre de hacer un fork del repositorio y enviar un pull request.