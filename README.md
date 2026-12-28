# laraigo-temas

Extensión de Chrome (Manifest V3) con nueve temas para `claro.laraigo.com`: **Año Nuevo** (ciudad con fuegos artificiales y cuenta regresiva), **Perú** (Año Nuevo blanquirrojo, con Machu Picchu, llamas y escarapelas), **Nórdico** (suéter tejido), **Papel** (papel recortado), **Gala** (esmeralda y oro), **Retro** (años 60), **Dulce** (árboles rosados, jengibre y bastones de caramelo), **Rosado** (amanecer nevado) y **Aurora** (noche polar). Se cambia desde el popup. Todo el código y los dibujos son propios. Solo cambia la apariencia: no lee valores de formularios ni envía datos.

## Instalación

1. Descomprime el zip.
2. En `chrome://extensions`, activa **Modo de desarrollador**.
3. Desactiva la extensión navideña anterior: las dos a la vez se mezclan.
4. Pulsa **Cargar descomprimida** y elige la carpeta `laraigo-temas`.

## Archivos

- `sky.js`: shader WebGL de los dos cielos (login, barra superior y popup).
- `scenes.js`: estilos Nórdico, Papel, Gala y Retro, y el trineo.
- `knit.svg`: tejido para el popup.
- `newyear.js` y `newyear.css`: estilo Año Nuevo, sus fuegos artificiales y la avioneta.
- `peru.js` y `peru.css`: estilo Perú, sobre la base de Año Nuevo.
- `candy.js`: ilustración del estilo Dulce.
- `snow.js`: cristales de nieve y escarcha en canvas.
- `content.js`: detecta la página y monta los efectos.
- `theme.css`: colores, botones, menú lateral y papel tapiz del chat.
- `popup.*`: interruptores.
