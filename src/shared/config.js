// Configuración compartida por content.js y popup.js. Se carga antes que ambos.
// Para agregar un estilo: añadirlo a STYLES (y a popup.html y theme.css).
(() => {
  "use strict";

  const defaults = { enabled: true, style: "nuevo", motion: true, sleigh: true, snow: true, frost: true, message: true };
  const STYLES = ["nuevo", "peru", "nordico", "papel", "gala", "retro", "dulce", "rosa", "aurora"];
  const ILU = STYLES.slice(0, 6); // comparten las reglas xa-ilu de theme.css
  const isNY = (s) => s === "nuevo" || s === "peru"; // dibujados por newyear.js

  // Normaliza las preferencias guardadas. "aurora" era el nombre anterior de "motion":
  // se respeta su valor si todavía no existe "motion", así no se pierden las preferencias.
  function normalize(saved = {}) {
    const p = {};
    for (const k of Object.keys(defaults)) p[k] = saved[k] ?? defaults[k];
    if (saved.motion === undefined && typeof saved.aurora === "boolean") p.motion = saved.aurora;
    for (const k of Object.keys(defaults)) if (k !== "style") p[k] = Boolean(p[k]);
    if (!STYLES.includes(p.style)) p.style = defaults.style;
    return p;
  }

  function load(cb) {
    chrome.storage.sync.get([...Object.keys(defaults), "aurora"], (saved) => cb(normalize(saved)));
  }

  function countdown(now = new Date()) {
    const y = now.getFullYear();
    const today = Date.UTC(y, now.getMonth(), now.getDate()), xmas = Date.UTC(y, 11, 25);
    const days = Math.round((xmas - today) / 86400000);
    if (days === 0) return "Feliz Navidad";
    if (days === 1) return "Hoy es Nochebuena";
    if (days < 0) return "Felices fiestas";
    return "Faltan " + days + " días para Navidad";
  }

  window.XA_CONFIG = { defaults, STYLES, ILU, isNY, normalize, load, countdown };
})();
