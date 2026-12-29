# laraigo-temas

Extensión de Chrome (Manifest V3) que cambia la apariencia de **Claro Laraigo** (`claro.laraigo.com`) con **nueve temas** festivos y decorativos. Se elige desde el popup. Solo cambia la apariencia: no lee valores de formularios ni envía datos.

<p align="center">
  <img src="docs/img/popup.png" alt="Popup de laraigo-temas con los nueve temas" width="300">
</p>

## Temas

| Tema | Descripción |
| --- | --- |
| **Año Nuevo** | Ciudad con fuegos artificiales, globos, copas y cuenta regresiva |
| **Perú** | Año Nuevo blanquirrojo con Machu Picchu, llamas y escarapelas |
| **Nórdico** | Suéter tejido |
| **Papel** | Papel recortado en capas |
| **Gala** | Esmeralda y oro |
| **Retro** | Estilo años 60 |
| **Dulce** | Árboles rosados, casa de jengibre y bastones de caramelo |
| **Rosado** | Amanecer nevado |
| **Aurora** | Noche polar con aurora boreal |

## Galería

Capturas de la pantalla de inicio de sesión con cada tema:

<table>
  <tr>
    <td align="center"><img src="docs/img/login-nuevo.png" width="290" alt="Año Nuevo"><br><b>Año Nuevo</b></td>
    <td align="center"><img src="docs/img/login-peru.png" width="290" alt="Perú"><br><b>Perú</b></td>
    <td align="center"><img src="docs/img/login-nordico.png" width="290" alt="Nórdico"><br><b>Nórdico</b></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/img/login-papel.png" width="290" alt="Papel"><br><b>Papel</b></td>
    <td align="center"><img src="docs/img/login-gala.png" width="290" alt="Gala"><br><b>Gala</b></td>
    <td align="center"><img src="docs/img/login-retro.png" width="290" alt="Retro"><br><b>Retro</b></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/img/login-dulce.png" width="290" alt="Dulce"><br><b>Dulce</b></td>
    <td align="center"><img src="docs/img/login-rosa.png" width="290" alt="Rosado"><br><b>Rosado</b></td>
    <td align="center"><img src="docs/img/login-aurora.png" width="290" alt="Aurora"><br><b>Aurora</b></td>
  </tr>
</table>

## Efectos

- **Cielo animado** con WebGL (aurora boreal y amanecer), fuegos artificiales y escenas ilustradas en SVG.
- **Nieve, confeti y escarcha** en las esquinas, en canvas.
- **Trineo de Santa** o **avioneta con mensaje** cruzando la pantalla.
- **Cuenta regresiva** en la barra superior.
- Respeta `prefers-reduced-motion`: sin animaciones si el sistema lo pide.

## Instalación

1. Descarga o clona este repositorio.
2. Abre `chrome://extensions` y activa **Modo de desarrollador**.
3. Si tienes instalada otra extensión navideña, desactívala: las dos juntas se mezclan.
4. Pulsa **Cargar descomprimida** y elige la carpeta raíz del repo (la que contiene `manifest.json`).
5. Abre `claro.laraigo.com` y usa el ícono de la extensión para elegir un tema.

Para generar un `.zip` listo para distribuir, ver [Desarrollo](#desarrollo).

## Estructura del proyecto

```
laraigo-temas/
├── manifest.json            Configuración de la extensión (Manifest V3)
├── assets/
│   ├── icons/               Ícono de la extensión (16, 32, 48 y 128 px)
│   └── knit.svg             Tejido del tema Nórdico en el popup
├── src/
│   ├── shared/config.js     Estilos, valores por defecto y cuenta regresiva
│   ├── content/content.js   Detecta la página, monta los efectos y observa cambios del DOM
│   ├── effects/             Dibujos y animaciones de cada tema
│   │   ├── sky.js           Cielo WebGL: aurora y amanecer rosado
│   │   ├── scenes.js        Nórdico, Papel, Gala, Retro y trineo
│   │   ├── candy.js         Dulce
│   │   ├── newyear.js       Año Nuevo: ciudad, fuegos y avioneta
│   │   ├── peru.js          Perú
│   │   └── snow.js          Nieve y escarcha
│   ├── styles/              Estilos de los temas (theme, newyear y peru)
│   └── popup/               Ventana de configuración (popup.html, .js y .css)
├── tests/config.test.js     Pruebas unitarias de la configuración
├── scripts/pack.ps1         Genera el .zip de la extensión
└── docs/img/                Capturas de este README
```

## Privacidad

- Permisos: solo `storage`, para guardar tus preferencias con `chrome.storage.sync`.
- Solo actúa en `https://claro.laraigo.com/*`.
- No lee valores de formularios ni envía datos a ningún servidor.

## Desarrollo

Requisitos: Node.js 18 o superior. Para generar el `.zip` se usa PowerShell 7 (`pwsh`).

```bash
npm test          # pruebas unitarias de la configuración (node:test)
npm run check     # revisa la sintaxis de los módulos principales
npm run pack      # genera dist/laraigo-temas-v<versión>.zip
```

Para agregar un tema nuevo hay que tocar `src/shared/config.js` (lista de estilos), `src/popup/popup.html` (botón), `src/styles/theme.css` (colores) y un módulo en `src/effects/` si tiene dibujos propios.

La versión se actualiza a mano en `manifest.json` y `package.json`.

## Créditos

Todo el código y los dibujos son propios.
