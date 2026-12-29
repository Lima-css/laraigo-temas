(() => {
  "use strict";

  const { defaults, STYLES, ILU, isNY, normalize, load: loadPrefs, countdown } = window.XA_CONFIG;
  const root = document.documentElement;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const started = Date.now();

  // Selectores de la app de Laraigo (cambian con sus versiones): si algo deja de funcionar, se toca solo aquí.
  const SEL = {
    appBar: "header.MuiAppBar-root",
    drawer: ".MuiDrawer-paper",
    password: 'input[type="password"]',
    submit: '[type="submit"], .MuiButton-containedPrimary',
    ctaOutlined: ".MuiButton-outlinedPrimary",
  };
  const LOGIN_PATH = /sign-in/i;

  let prefs = normalize({});
  let loginNow = null, lastLeft = -1, noSky = false, timer = 0;
  let sky = null, sleigh = null, party = null, snow = null;
  let skyKey = "", sleighKey = "", partyKey = "", snowKey = "";
  const warned = new Set();
  const warnOnce = (k, msg) => { if (!warned.has(k)) { warned.add(k); console.warn("[laraigo-temas] " + msg); } };

  const isLogin = () => LOGIN_PATH.test(location.pathname);
  const header = () => document.querySelector(SEL.appBar);
  const drawerRight = () => Math.max(0, document.querySelector(SEL.drawer)?.getBoundingClientRect().right || 0);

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
    const pass = document.querySelector(SEL.password);
    const form = pass ? pass.closest("form") || pass.parentElement
      : [...document.querySelectorAll("main form, form")].find((f) => !ours(f));
    if (!form) {
      // La app renderiza el formulario después de cargar: se avisa solo si tarda demasiado
      if (Date.now() - started > 8000) warnOnce("login-form", "No se encontró el formulario de acceso; el tema de login no marca la tarjeta.");
      return;
    }
    if (ours(form)) return;
    clearMarks();
    let card = form;
    for (let e = card.parentElement; e && e !== document.body; e = e.parentElement) {
      const r = e.getBoundingClientRect();
      if (r.width > 580 || r.height > innerHeight * 0.96) break;
      card = e;
    }
    card.setAttribute("data-xa-card", parseFloat(getComputedStyle(card).paddingLeft) < 16 ? "pad" : "");
    // Sin botón de envío, el de acceso externo pasa a ser el principal
    if (!card.querySelector(SEL.submit)) card.querySelector(SEL.ctaOutlined)?.setAttribute("data-xa-cta", "");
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

  function destroyAll() {
    sky?.destroy(); snow?.destroy(); sleigh?.destroy(); party?.destroy();
    sky = snow = sleigh = party = null;
    skyKey = sleighKey = partyKey = snowKey = "";
    noSky = false;
  }

  // Cada efecto tiene su propia clave: solo se recrea cuando cambia lo que le afecta.
  function sync() {
    const login = isLogin(), style = prefs.style, ny = isNY(style), ilu = ILU.includes(style), on = prefs.enabled;
    if (login !== loginNow || !on) clearMarks();
    loginNow = login;

    root.classList.toggle("xa-on", on);
    root.classList.toggle("xa-login", on && login);
    root.classList.toggle("xa-app", on && !login);
    for (const s of STYLES) root.classList.toggle("xa-" + s, on && (s === style || (s === "rosa" && style === "dulce")));
    root.classList.toggle("xa-ilu", on && ilu);
    if (!on) { destroyAll(); return; }

    if (login) markLogin(); else markWall();

    const host = login ? document.body : header();
    if (!host && !login && Date.now() - started > 8000) warnOnce("header", "No se encontró la barra superior; los efectos del tema no se muestran en esta pantalla.");

    // Cielo (WebGL). Si cambia el estilo, el modo de movimiento o la pantalla, se recrea.
    const skyK = [login, style, prefs.motion].join("|");
    if (skyK !== skyKey) { sky?.destroy(); sky = null; noSky = false; skyKey = skyK; }
    if (sky && !sky.canvas.isConnected) { sky.destroy(); sky = null; }
    if (!sky && host && !noSky) {
      const art = ny ? window.XA_NEWYEAR : style === "dulce" ? window.XA_CANDY : ilu ? window.XA_SCENES : window.XA_SKY;
      sky = art.mount(host, login ? "scene" : "strip", still || !prefs.motion, ilu ? style : style === "rosa");
      noSky = !sky; // sin WebGL no se reintenta: queda el degradado de theme.css
    }

    // Trineo o avioneta
    const sleighK = [login, style, prefs.sleigh].join("|");
    if (sleighK !== sleighKey) { sleigh?.destroy(); sleigh = null; sleighKey = sleighK; }
    if (sleigh && !sleigh.canvas.isConnected) { sleigh.destroy(); sleigh = null; }
    if (!sleigh && host && prefs.sleigh && !still) {
      const kind = login ? "scene" : "strip";
      sleigh = ny ? window.XA_NEWYEAR.plane(host, kind, style) : window.XA_SLEIGH.mount(host, kind);
    }

    // Año Nuevo cambia la escarcha por globos, copas y champán
    const left = login ? 0 : drawerRight();
    const partyK = [login, style, prefs.frost].join("|");
    if (partyK !== partyKey) { party?.destroy(); party = null; partyKey = partyK; }
    if (party && !party.canvas.isConnected) party = null;
    if (!party && ny && prefs.frost) party = window.XA_NEWYEAR.party(document.body, login ? "scene" : "strip", still, style);
    if (party && left !== lastLeft) party.canvas.style.setProperty("--left", left + "px");
    lastLeft = left;

    // Nieve y escarcha
    const snowK = [login, style, prefs.snow, prefs.frost].join("|");
    if (snowK !== snowKey) { snow?.destroy(); snow = null; snowKey = snowK; }
    if (snow && !snow.canvas.isConnected) { snow.destroy(); snow = null; }
    if (!snow && (prefs.snow || (prefs.frost && !ny))) {
      snow = window.XA_SNOW.mount(document.body, {
        login, style, snow: prefs.snow, frost: prefs.frost && !ny, still,
        bounds: () => ({ left: login ? 0 : drawerRight() }),
      });
    }

    const h = header();
    if (h && !login) {
      const text = !prefs.message ? "" : ny ? window.XA_NEWYEAR.message() : countdown();
      if ((h.getAttribute("data-xa-msg") || "") !== text) text ? h.setAttribute("data-xa-msg", text) : h.removeAttribute("data-xa-msg");
    }
  }

  // Se agrupan los cambios del DOM. Los nodos que pone la propia extensión (clases xa-*) se ignoran
  // para no entrar en bucle.
  // Sube solo hasta <body>: <html> lleva clases xa-* y no debe contar como nodo propio.
  const own = (n) => {
    for (let e = n; e && e !== document.body && e !== root; e = e.parentElement)
      if (e.nodeType === 1 && [...e.classList].some((c) => c.startsWith("xa-"))) return true;
    return false;
  };
  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(sync, 120);
  }
  const observer = new MutationObserver((records) => {
    for (const r of records) {
      if (r.type === "attributes") { if (!own(r.target)) return schedule(); continue; }
      if (own(r.target)) continue;
      if ([...r.addedNodes, ...r.removedNodes].some((n) => !own(n))) return schedule();
    }
  });

  const reload = () => loadPrefs((p) => { prefs = p; sync(); });
  reload();
  chrome.storage.onChanged.addListener((_, area) => { if (area === "sync") reload(); });
  // La app cambia de ruta y rehace el DOM sin recargar: el observador lo detecta.
  // popstate cubre el botón atrás; el temporizador de 60 s actualiza la cuenta regresiva al cambiar de día.
  addEventListener("popstate", schedule);
  observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "style"] });
  setInterval(schedule, 60000);
})();
