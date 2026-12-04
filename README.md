# Manolitrobox

Juguete musical para el navegador: arrastra un símbolo a un personaje y se pone a cantar en bucle, a tempo con los demás. También puedes grabar tu voz con el micro y dársela a un personaje.

Todo funciona con una sola página (`index.html`) y sonidos generados con Web Audio, sin archivos de audio.

## Ver en local

Abre `index.html` con un servidor local (por ejemplo `python3 -m http.server`) y entra en `http://localhost:8000`. El micro solo funciona en `localhost` o en una web con `https`.

## Editar

- `src/shell.html`: estilos, personajes, bailes y controles.
- `src/audio.js`: los 20 sonidos.
- `src/state.js`: el reloj del loop y el estado de cada personaje.
- `python3 build.py` vuelve a generar `index.html`.
- `tools/`: scripts para recortar las hojas de personajes y alargar la ropa por debajo del marco.
