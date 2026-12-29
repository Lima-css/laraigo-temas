(() => {
  "use strict";

  const defaults = { enabled: true, style: "nuevo", aurora: true, sleigh: true, snow: true, frost: true, message: true };
  const root = document.documentElement;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const STYLES = ["nuevo", "peru", "nordico", "papel", "gala", "retro", "dulce", "rosa", "aurora"];
  const ILU = STYLES.slice(0, 6); // comparten las reglas xa-ilu de theme.css
  const isNY = (s) => s === "nuevo" || s === "peru"; // dibujados por newyear.js
  let prefs = defaults, sleigh = null, party = null, sky = null, snow = null, key = "", noSky = false;

  const isLogin = () => /sign-in/i.test(location.pathname);
  const header = () => document.querySelector("header.MuiAppBar-root");

  function message() {
    const n = new Date(), y = n.getFullYear();
    const today = Date.UTC(y, n.getMonth(), n.getDate()), xmas = Date.UTC(y, 11, 25);
    const days = Math.round((xmas - today) / 86400000);
    if (days === 0) return "Feliz Navidad";
    if (days === 1) return "Hoy es Nochebuena";
    if (days < 0) return "Felices fiestas";
    return "Faltan " + days + " días para Navidad";
  }

  // Login: sin conocer sus clases (cambian en cada versión), se ubica la caja a partir del campo de contraseña
  // o, si solo hay un botón de acceso (p. ej. "Iniciar sesión con ISAM"), del formulario;
  // y se vuelven transparentes los fondos que taparían el paisaje. No se lee ningún valor del formulario.
  function markLogin() {
    // Los formularios de LUCARIO (panel y perfil) no son el login: no deben marcarse como tarjeta.
    const ours = (f) => f.closest("#lucario-container, #lc-advisor-setup, .lucario-widget");
    const marked = document.querySelector("[data-xa-card]");
    // Una marca que ya quedó en LUCARIO (versión anterior) se retira; una marca válida no se toca.
    if (marked && !ours(marked)) return;
    if (marked) clearMarks();
    const pass = document.querySelector('input[type="password"]');
    const form = pass ? pass.closest("form") || pass.parentElement
      : [...document.querySelectorAll("main form, form")].find((f) => !ours(f));
    if (!form || ours(form)) return;
    clearMarks();
    let card = form;
    for (let e = card.parentElement; e && e !== document.body; e = e.parentElement) {
      const r = e.getBoundingClientRect();
      if (r.width > 580 || r.height > innerHeight * 0.96) break;
      card = e;
    }
    card.setAttribute("data-xa-card", parseFloat(getComputedStyle(card).paddingLeft) < 16 ? "pad" : "");
    // Sin botón de envío, el de acceso externo pasa a ser el principal
    if (!card.querySelector('[type="submit"], .MuiButton-containedPrimary')) card.querySelector(".MuiButton-outlinedPrimary")?.setAttribute("data-xa-cta", "");
    // Texto que cuelga por debajo de la caja (el copyright): va sobre el paisaje
    const foot = card.lastElementChild;
    if (foot && foot.getBoundingClientRect().top >= card.getBoundingClientRect().bottom - 1) foot.setAttribute("data-xa-foot", "");
    for (let e = card.parentElement; e && e !== document.body; e = e.parentElement) {
      e.setAttribute("data-xa-clear", "");
      // Paneles laterales grandes (p. ej. la mitad de color junto al formulario)
      for (const s of e.children) {
        const r = s.getBoundingClientRect();
        if (s !== card && !s.contains(card) && r.width > innerWidth * 0.3 && r.height > innerHeight * 0.7 && !/^(IMG|VIDEO|CANVAS)$/.test(s.tagName)) s.setAttribute("data-xa-panel", "");
      }
    }
  }

  // Chat: marca el panel que usa un papel tapiz repetido para poner el navideño
  function markWall() {
    if (document.querySelector("[data-xa-wall]")) return;
    const main = document.querySelector("main");
    if (!main) return;
    const m = main.getBoundingClientRect();
    for (const fx of [0.35, 0.5, 0.65]) {
      for (const e of document.elementsFromPoint(m.left + m.width * fx, innerHeight * 0.5)) {
        if (!main.contains(e) || e === main) continue;
        const r = e.getBoundingClientRect();
        if (r.width < 260 || r.height < 200) continue;
        if (getComputedStyle(e).backgroundImage.includes("url(")) { e.setAttribute("data-xa-wall", ""); return; }
      }
    }
  }

  function clearMarks() {
    for (const a of ["data-xa-card", "data-xa-cta", "data-xa-foot", "data-xa-clear", "data-xa-panel", "data-xa-wall", "data-xa-msg"])
      for (const e of document.querySelectorAll("[" + a + "]")) e.removeAttribute(a);
  }

  function teardown() {
    sky?.destroy(); snow?.destroy(); sleigh?.destroy(); party?.destroy();
    sky = snow = sleigh = party = null;
    clearMarks();
  }

  function sync() {
    const login = isLogin(), k = JSON.stringify([prefs, login]);
    if (k !== key) { teardown(); key = k; noSky = false; }
    root.classList.toggle("xa-on", prefs.enabled);
    root.classList.toggle("xa-login", prefs.enabled && login);
    root.classList.toggle("xa-app", prefs.enabled && !login);
    const style = STYLES.includes(prefs.style) ? prefs.style : defaults.style;
    for (const s of STYLES) root.classList.toggle("xa-" + s, prefs.enabled && (s === style || (s === "rosa" && style === "dulce")));
    root.classList.toggle("xa-ilu", prefs.enabled && ILU.includes(style));
    if (!prefs.enabled) return;

    if (login) markLogin(); else markWall();

    const host = login ? document.body : header();
    if (sky && !sky.canvas.isConnected) { sky.destroy(); sky = null; }
    if (!sky && host && !noSky) {
      const art = isNY(style) ? window.XA_NEWYEAR : style === "dulce" ? window.XA_CANDY : ILU.includes(style) ? window.XA_SCENES : window.XA_SKY;
      sky = art.mount(host, login ? "scene" : "strip", still || !prefs.aurora, ILU.includes(style) ? style : style === "rosa");
      noSky = !sky; // sin WebGL no se reintenta: queda el degradado de theme.css
    }

    if (sleigh && !sleigh.canvas.isConnected) { sleigh.destroy(); sleigh = null; }
    if (!sleigh && host && prefs.sleigh && !still) {
      const kind = login ? "scene" : "strip";
      sleigh = isNY(style) ? window.XA_NEWYEAR.plane(host, kind, style) : window.XA_SLEIGH.mount(host, kind);
    }

    // Año Nuevo cambia la escarcha por globos, copas y champán
    const ny = isNY(style), left = login ? 0 : Math.max(0, document.querySelector(".MuiDrawer-paper")?.getBoundingClientRect().right || 0);
    if (party && !party.canvas.isConnected) party = null;
    if (!party && ny && prefs.frost) party = window.XA_NEWYEAR.party(document.body, login ? "scene" : "strip", still, style);
    party?.canvas.style.setProperty("--left", left + "px");

    if (snow && !snow.canvas.isConnected) { snow.destroy(); snow = null; }
    if (!snow && (prefs.snow || (prefs.frost && !ny))) {
      snow = window.XA_SNOW.mount(document.body, {
        login, style, snow: prefs.snow, frost: prefs.frost && !ny, still,
        bounds: () => ({ left: login ? 0 : Math.max(0, document.querySelector(".MuiDrawer-paper")?.getBoundingClientRect().right || 0) }),
      });
    }

    const h = header();
    if (h && !login) {
      const text = !prefs.message ? "" : isNY(style) ? window.XA_NEWYEAR.message() : message();
      if ((h.getAttribute("data-xa-msg") || "") !== text) text ? h.setAttribute("data-xa-msg", text) : h.removeAttribute("data-xa-msg");
    }
  }

  const load = () => chrome.storage.sync.get(defaults, (p) => { prefs = p; sync(); });
  load();
  chrome.storage.onChanged.addListener((_, area) => { if (area === "sync") load(); });
  setInterval(sync, 1000); // la app cambia de ruta y rehace el DOM sin recargar
})();
