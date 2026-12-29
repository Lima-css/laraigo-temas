<div align="center">
  <img src="assets/icons/icon128.png" alt="laraigo-temas" width="112">
  <h1>🎨 laraigo-temas</h1>
  <p><strong>Nueve temas festivos para Claro Laraigo</strong></p>
  <p>Extensión para Chrome · Manifest V3 · Interfaz en español</p>
  <p>
    <img src="https://img.shields.io/badge/Chrome-Manifest%20V3-2563eb?logo=googlechrome&logoColor=white" alt="Chrome, Manifest V3">
    <img src="https://img.shields.io/badge/versi%C3%B3n-2.6.0-7c3aed" alt="Versión 2.6.0">
  </p>
</div>

---

## ✨ Temas

| Tema | Qué muestra |
| --- | --- |
| 🎆 **Año Nuevo** | Ciudad con fuegos artificiales, globos, copas y cuenta regresiva |
| 🇵🇪 **Perú** | Año Nuevo blanquirrojo con Machu Picchu, llamas y escarapelas |
| 🧶 **Nórdico** | Suéter tejido |
| ✂️ **Papel** | Papel recortado en capas |
| 💎 **Gala** | Esmeralda y oro |
| 🕺 **Retro** | Estilo años 60 |
| 🍬 **Dulce** | Árboles rosados, casa de jengibre y bastones de caramelo |
| 🌸 **Rosado** | Amanecer nevado |
| 🌌 **Aurora** | Noche polar con aurora boreal |

## 🖼️ Galería

Pantalla de inicio de sesión con cada tema:

<table>
  <tr>
    <td align="center"><img src="docs/img/login-nuevo.png" width="290" alt="Año Nuevo"><br><b>🎆 Año Nuevo</b></td>
    <td align="center"><img src="docs/img/login-peru.png" width="290" alt="Perú"><br><b>🇵🇪 Perú</b></td>
    <td align="center"><img src="docs/img/login-nordico.png" width="290" alt="Nórdico"><br><b>🧶 Nórdico</b></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/img/login-papel.png" width="290" alt="Papel"><br><b>✂️ Papel</b></td>
    <td align="center"><img src="docs/img/login-gala.png" width="290" alt="Gala"><br><b>💎 Gala</b></td>
    <td align="center"><img src="docs/img/login-retro.png" width="290" alt="Retro"><br><b>🕺 Retro</b></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/img/login-dulce.png" width="290" alt="Dulce"><br><b>🍬 Dulce</b></td>
    <td align="center"><img src="docs/img/login-rosa.png" width="290" alt="Rosado"><br><b>🌸 Rosado</b></td>
    <td align="center"><img src="docs/img/login-aurora.png" width="290" alt="Aurora"><br><b>🌌 Aurora</b></td>
  </tr>
</table>

## 🎞️ Efectos

| Efecto | Descripción |
| --- | --- |
| 🌌 **Cielo animado** | Aurora boreal y amanecer con WebGL, fuegos artificiales y escenas en SVG |
| ❄️ **Nieve y confeti** | Cristales, confeti y escarcha en las esquinas (canvas) |
| 🛷 **Trineo o avioneta** | El trineo de Santa o una avioneta con mensaje cruzan la pantalla |
| ⏳ **Cuenta regresiva** | Días que faltan para Navidad o Año Nuevo, en la barra superior |
| ♿ **Accesible** | Sin animaciones si el sistema pide reducir el movimiento |

## 🚀 Instalación

1. Descarga o clona este repositorio y conserva su estructura de carpetas.
2. Abre `chrome://extensions`.
3. Activa **Modo de desarrollador** y pulsa **Cargar descomprimida**.
4. Elige la carpeta raíz del proyecto: debe contener `manifest.json`.
5. Abre `claro.laraigo.com` y usa el ícono de la extensión para elegir un tema.

> **Importante:** si tienes instalada otra extensión navideña, desactívala. Dos temas juntos se mezclan.

Para generar un `.zip` listo para distribuir, ver la sección 🛠️ Desarrollo más abajo.

## 🔐 Privacidad y permisos

- 🔑 **Permiso único:** `storage`, para guardar tus preferencias con `chrome.storage.sync`.
- 🌐 **Solo actúa** en `https://claro.laraigo.com/*`.
- 🙈 **No lee valores** de formularios y **no envía datos** a ningún servidor.

## 🗂️ Estructura del proyecto

```text
laraigo-temas/
├── manifest.json            Configuración de la extensión (Manifest V3)
├── assets/
│   ├── icons/               Ícono de la extensión (16, 32, 48 y 128 px)
│   └── knit.svg             Tejido del tema Nórdico en el popup
├── src/
│   ├── shared/config.js     Estilos, valores por defecto y cuenta regresiva
│   ├── content/content.js   Detecta la página, monta los efectos y observa cambios
│   ├── effects/             Dibujos y animaciones de cada tema
│   │   ├── sky.js           Cielo WebGL: aurora y amanecer rosado
│   │   ├── scenes.js        Nórdico, Papel, Gala, Retro y trineo
│   │   ├── candy.js         Dulce
│   │   ├── newyear.js       Año Nuevo: ciudad, fuegos y avioneta
│   │   ├── peru.js          Perú
│   │   └── snow.js          Nieve y escarcha
│   ├── styles/              Estilos de los temas (theme, newyear y peru)
│   └── popup/               Ventana de configuración (HTML, JS y CSS)
├── tests/config.test.js     Pruebas unitarias de la configuración
├── scripts/pack.ps1         Genera el .zip de la extensión
└── docs/img/                Capturas de este README
```

## 🛠️ Desarrollo

Requisitos: **Node.js 18 o superior**. Para generar el `.zip` se usa **PowerShell 7** (`pwsh`).

```bash
npm test          # 🧪 pruebas unitarias de la configuración
npm run check     # 🔍 revisa la sintaxis de los módulos principales
npm run pack      # 📦 genera dist/laraigo-temas-v<versión>.zip
```

> **Agregar un tema:** toca `src/shared/config.js` (lista de estilos), `src/popup/popup.html` (botón), `src/styles/theme.css` (colores) y, si tiene dibujos propios, un módulo en `src/effects/`.

La versión se actualiza a mano en `manifest.json` y `package.json`.

## 🧭 Créditos

Todo el código y los dibujos son propios.
