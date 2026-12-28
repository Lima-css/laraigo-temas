// Estilo "Año Nuevo": ciudad de noche frente al agua, con fuegos artificiales en canvas. Dibujos propios.
// XA_NEWYEAR.mount(contenedor, "scene" | "strip", quieto, estilo) tiene la misma interfaz que XA_SKY.
// Otros estilos (peru.js) reutilizan todo esto registrando sus dibujos y colores en XA_NEWYEAR.looks.
// XA_NEWYEAR.plane(contenedor, "scene" | "strip") cruza el cielo con una avioneta y su mensaje.
(() => {
  "use strict";
  const TAU = Math.PI * 2, WATER = 750; // línea del agua en el lienzo de 1600 x 900
  const HUES = ["#ffd23f", "#ff5c93", "#3fdcec", "#a98bff", "#ff9447", "#fff3c9"];
  const rnd = (i, k = 1) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
  const at = (x, y, s, body) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
  const svg = (box, body, extra = "") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" ${extra}>${body}</svg>`;

  // En enero celebra el año que empezó; el resto del tiempo, el que viene
  const year = (d = new Date()) => d.getFullYear() + (d.getMonth() === 0 ? 0 : 1);
  function message(d = new Date()) {
    const y = year(d);
    if (d.getMonth() === 0) return "¡Feliz " + y + "!";
    const days = Math.round((Date.UTC(y, 0, 1) - Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())) / 86400000);
    if (days > 1) return "Faltan " + days + " días para el " + y;
    const sec = Math.ceil((new Date(y, 0, 1) - d) / 1000);
    if (sec <= 60) return sec > 10 ? "¡Faltan " + sec + " segundos!" : "¡" + sec + "!";
    const min = Math.ceil((new Date(y, 0, 1) - d) / 60000), h = Math.floor(min / 60);
    return "Faltan " + [h && h + " h", min % 60 && (min % 60) + " min"].filter(Boolean).join(" ") + " para el " + y;
  }

  // ---------------- Ciudad ----------------
  function buildings(w, base, min, max, color, seed, lit) {
    let s = "", win = "", x = -10;
    for (let i = 0; x < w; i++) {
      const bw = 44 + rnd(i, seed) * 62, h = min + rnd(i, seed + 1) * (max - min), y = base - h, top = Math.floor(rnd(i, seed + 2) * 4);
      s += `M${x.toFixed(0)} ${base}V${y.toFixed(0)}h${bw.toFixed(0)}V${base}z`;
      const m = x + bw / 2;
      if (top === 1) s += `M${(m - 14).toFixed(0)} ${y.toFixed(0)}v-16h28v16zM${(m - 1.5).toFixed(0)} ${(y - 16).toFixed(0)}v-34h3v34z`;
      if (top === 2) s += `M${x.toFixed(0)} ${y.toFixed(0)}l${(bw / 2).toFixed(0)}-34 ${(bw / 2).toFixed(0)} 34z`;
      if (top === 3) s += `M${(x + 8).toFixed(0)} ${y.toFixed(0)}v-14h${(bw - 16).toFixed(0)}v14z`;
      for (let r = 0, wy = y + 12; wy < base - 14; wy += 15, r++) for (let c = 0, wx = x + 8; wx < x + bw - 10; wx += 13, c++)
        if (rnd(i * 97 + r * 13 + c, seed + 3) < lit) win += `M${wx.toFixed(0)} ${wy.toFixed(0)}h6v8h-6z`;
      x += bw + 3;
    }
    return `<path fill="${color}" d="${s}"/><path fill="#ffd97a" opacity=".8" d="${win}"/>`;
  }
  const clock = `<path fill="#241447" d="M-34 0V-290H34V0z"/><path fill="#2f1a5a" d="M-42-290h84v-84h-84z"/><path fill="#ffd23f" d="M-46-374H46v-7H-46zM-46-286H46v-7H-46z"/><path fill="#2f1a5a" d="M-40-381L0-470 40-381z"/><path fill="#ffd23f" d="M-1.5-468h3v-26h-3z"/><circle cy="-332" r="34" fill="#fff6d6"/><g stroke="#2a1650" stroke-linecap="round">${Array.from({ length: 12 }, (_, i) => `<path stroke-width="${i % 3 ? 2 : 4}" d="M0-29V-25" transform="translate(0 -332) rotate(${i * 30})"/>`).join("")}<path stroke-width="4.5" d="M0-332V-348" transform="rotate(-2 0 -332)"/><path stroke-width="3" d="M0-332V-356" transform="rotate(-12 0 -332)"/></g><path fill="#ffd97a" d="M-14-250h8v30h-8zM6-250h8v30H6zM-14-190h8v30h-8zM6-190h8v30H6zM-14-130h8v30h-8zM6-130h8v30H6z"/>`;
  const wheel = (() => {
    let spokes = "", cabs = "", dots = "";
    for (let i = 0; i < 12; i++) {
      const a = (i * TAU) / 12, x = (Math.cos(a) * 112).toFixed(1), y = (Math.sin(a) * 112).toFixed(1);
      spokes += `M0 0L${x} ${y}`;
      cabs += `<circle cx="${x}" cy="${y}" r="10" fill="${HUES[i % 5]}"/>`;
      for (let k = 1; k < 5; k++) dots += `<circle cx="${(x * k * 0.19).toFixed(1)}" cy="${(y * k * 0.19).toFixed(1)}" r="2" fill="#fff3c9"/>`;
    }
    return `<path stroke="#4a2f86" stroke-width="9" fill="none" d="M-62 150L0 0 62 150"/><g class="xa-wheel"><circle r="112" fill="none" stroke="#7a55c7" stroke-width="5"/><circle r="99" fill="none" stroke="#7a55c7" stroke-width="2"/><path stroke="#7a55c7" stroke-width="2" d="${spokes}"/>${dots}${cabs}</g><circle r="11" fill="#ffd23f"/>`;
  })();

  // Letrero del año, con focos sobre el trazo de cada cifra (caja de 60 x 100)
  const DIGIT = [
    "M0 30A30 30 0 0 1 60 30V70A30 30 0 0 1 0 70Z", "M10 20L34 0V100M12 100H56", "M0 28A30 28 0 0 1 60 30Q60 50 0 100H62",
    "M2 14Q14 0 30 0A26 24 0 0 1 30 48H22M30 48A28 26 0 0 1 30 100Q10 100 0 84", "M46 100V0L0 68H62", "M56 0H8L4 46Q16 36 30 36A30 32 0 0 1 30 100Q10 100 0 86",
    "M50 0Q0 22 0 68A30 32 0 1 0 60 68A30 32 0 0 0 2 58", "M0 0H60L22 100", "M30 48A24 24 0 1 1 30 0A24 24 0 1 1 30 48A28 26 0 1 1 30 100A28 26 0 1 1 30 48", "M10 100Q60 78 60 32A30 32 0 1 0 0 32A30 32 0 0 0 58 42",
  ];
  const sign = (y, [edge, fill, b1, b2] = ["#ffd23f", "#8a1f5c", "#fff3c9", "#ffd23f"]) => {
    const d = [...String(y)].map((n, i) => `<path transform="translate(${i * 98} 0)" d="${DIGIT[n]}"/>`).join("");
    return `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="${edge}" stroke-width="34">${d}</g><g stroke="${fill}" stroke-width="25">${d}</g><g class="xa-bulb" stroke="${b1}" stroke-width="10" stroke-dasharray="0 32">${d}</g><g class="xa-bulb xa-bulb2" stroke="${b2}" stroke-width="10" stroke-dasharray="0 32" stroke-dashoffset="16">${d}</g></g>`;
  };

  function city() {
    let s = `<defs><linearGradient id="xanw" x2="0" y2="1"><stop stop-color="#7a2f7c" stop-opacity=".75"/><stop offset="1" stop-color="#0c0a2b" stop-opacity=".92"/></linearGradient></defs>`;
    s += `<g opacity=".75">${buildings(1600, WATER, 90, 300, "#3a2068", 3, 0.22)}</g>`;
    s += at(300, WATER, 1, clock) + at(1330, WATER - 145, 1.1, wheel) + buildings(1600, WATER, 40, 150, "#1c1140", 11, 0.4);
    s += `<rect y="${WATER}" width="1600" height="150" fill="url(#xanw)"/>`;
    let w = "";
    for (let i = 0; i < 90; i++) { const x = rnd(i, 21) * 1600, y = WATER + 8 + rnd(i, 22) * 135; w += `<path stroke="${HUES[i % 6]}" opacity="${(0.15 + rnd(i, 23) * 0.4).toFixed(2)}" d="M${x.toFixed(0)} ${y.toFixed(0)}h${(10 + rnd(i, 24) * 46).toFixed(0)}"/>`; }
    s += `<g stroke-width="2.5" stroke-linecap="round">${w}</g>`;
    const n = sign(year());
    s += `<g class="xa-sign" opacity=".28" transform="translate(608 ${WATER + 142}) scale(1.08 -.6)">${n}</g>`;
    return s + `<g class="xa-sign"><path fill="#120b30" d="M560 ${WATER + 16}h480l-26 20H586z"/>${at(608, WATER - 112, 1.08, n)}</g>`;
  }
  const lantern = svg("-24 -34 48 68", `<path fill="#ff9d3f" d="M-18 20Q-26-28 0-30 26-28 18 20z"/><path fill="#ffd978" d="M-11 20Q-15-14 0-18 15-14 11 20z"/><path fill="#a3471c" d="M-18 20h36l-2 6h-32z"/><circle cy="24" r="5" fill="#fff6d0"/>`);

  // ---------------- Fuegos artificiales ----------------
  // Cada explosión se calcula a partir de su edad, sin guardar el estado de cada chispa.
  function burst(x, y, r, born, hues, i = Math.random() * 999) {
    const type = Math.floor(rnd(i, 5) * 6), n = type === 3 ? 44 : 64, sparks = []; // 3 sauce, 4 corazón, 5 estrella
    for (let k = 0; k < n; k++) {
      if (type === 4) {
        const q = (k / n) * TAU;
        sparks.push([Math.sin(q) ** 3, -(13 * Math.cos(q) - 5 * Math.cos(2 * q) - 2 * Math.cos(3 * q) - Math.cos(4 * q)) / 16, 1]);
        continue;
      }
      if (type === 5) {
        const e = (k / n) * 10, j = Math.floor(e), f = e - j, P = (m) => { const l = m % 2 ? 0.42 : 1, g = (m * TAU) / 10 - TAU / 4; return [Math.cos(g) * l, Math.sin(g) * l]; };
        const [x0, y0] = P(j), [x1, y1] = P(j + 1);
        sparks.push([x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, 1]);
        continue;
      }
      const a = (k / n) * TAU + rnd(k + i, 6) * 0.12;
      sparks.push([Math.cos(a), Math.sin(a), type === 1 ? 1 : type === 2 ? (k % 2 ? 1 : 0.5) : 0.25 + 0.75 * Math.sqrt(rnd(k + i, 7))]);
    }
    const c = Math.floor(rnd(i, 8) * 5);
    return { x, y, r, born, sparks, life: type === 3 ? 2.8 : 2, fall: type === 3 ? 0.75 : 0.3, colors: type === 3 ? ["#ffd23f", "#fff3c9"] : [hues[c], hues[(c + 1 + (i % 3 | 0)) % 6]] };
  }
  function drawBurst(ctx, b, t, line) {
    const p = t / b.life;
    if (p < 0 || p > 1) return;
    const reach = (u) => 1 - Math.exp(-3.4 * Math.max(0, u)), q0 = reach(p - 0.09), q1 = reach(p), g0 = b.fall * Math.max(0, p - 0.09) ** 2, g1 = b.fall * p * p;
    const flip = line ? [1, -0.45] : [1];
    if (p < 0.12) {
      const glow = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r * 0.8);
      glow.addColorStop(0, "rgba(255,240,210,.7)"); glow.addColorStop(1, "rgba(255,240,210,0)");
      ctx.globalAlpha = 1 - p / 0.12; ctx.fillStyle = glow; ctx.fillRect(b.x - b.r, b.y - b.r, b.r * 2, b.r * 2);
    }
    for (const f of flip) for (let c = 0; c < 2; c++) {
      const Y = (v) => (f > 0 ? v : line + (line - v) * 0.45);
      ctx.beginPath();
      for (let k = c; k < b.sparks.length; k += 2) {
        if (p > 0.6 && (k * 7 + Math.floor(t * 14)) % 5 < 2) continue; // titilan al apagarse
        const [cx, cy, v] = b.sparks[k], y1 = b.y + (cy * v * q1 + g1) * b.r;
        if (f < 0 && Y(y1) < line) continue;
        ctx.moveTo(b.x + cx * v * q0 * b.r, Y(b.y + (cy * v * q0 + g0) * b.r));
        ctx.lineTo(b.x + cx * v * q1 * b.r, Y(y1));
      }
      ctx.globalAlpha = (f > 0 ? 1 : 0.22) * Math.min(1, (1 - p) * 1.8);
      ctx.strokeStyle = b.colors[c];
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function fireworks(canvas, kind, still, hues) {
    const ctx = canvas.getContext("2d"), scene = kind === "scene";
    if (!ctx) return () => {};
    let w = 0, h = 0, line = 0, list = [], next = 0, raf = 0, last = 0, dead = false;
    function size() {
      const k = Math.min(1.5, window.devicePixelRatio || 1);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(w * k)); canvas.height = Math.max(1, Math.round(h * k));
      ctx.setTransform(k, 0, 0, k, 0, 0);
      line = scene ? h - (900 - WATER) * Math.max(w / 1600, h / 900) : 0;
      ctx.lineCap = "round";
      ctx.lineWidth = scene ? Math.max(1, h / 380) : 1.3;
      if (still) frame();
    }
    // Sube como cohete y explota; en el login se evita el centro, donde está el formulario
    function launch(now, x, y) {
      const side = Math.random() < 0.5 ? 0.04 + Math.random() * 0.3 : 0.66 + Math.random() * 0.3;
      const r = scene ? h * (0.13 + Math.random() * 0.13) : h * (0.4 + Math.random() * 0.35);
      const quick = x !== undefined;
      list.push(burst(quick ? x : w * (scene ? side : 0.14 + Math.random() * 0.56), quick ? y : h * (scene ? 0.1 + Math.random() * 0.34 : 0.25 + Math.random() * 0.45), r, now + (scene && !quick ? 0.9 : 0), hues));
    }
    function paint(now) {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (const b of list) {
        const t = now - b.born;
        if (t < 0) { // cohete
          const u = 1 + t / 0.9, y = line + (b.y - line) * (1 - (1 - u) ** 2);
          ctx.globalAlpha = 0.9; ctx.strokeStyle = "#ffe9a8";
          ctx.beginPath(); ctx.moveTo(b.x, y); ctx.lineTo(b.x, y + h * 0.035 * (1 - u) + 3); ctx.stroke();
        } else drawBurst(ctx, b, t, line);
      }
      ctx.globalAlpha = 1;
    }
    function frame() { // imagen fija
      const spots = scene ? [[0.14, 0.24, 0.22], [0.31, 0.12, 0.13], [0.72, 0.16, 0.16], [0.88, 0.27, 0.23]] : [[0.2, 0.5, 0.6], [0.34, 0.4, 0.5], [0.62, 0.5, 0.6]];
      list = spots.map(([x, y, r], i) => burst(w * x, h * y, h * r, 0, hues, i * 7 + 2));
      paint(0.9);
    }
    function loop(ms) {
      if (dead) return;
      raf = requestAnimationFrame(loop);
      if (document.hidden || ms - last < 30) return;
      last = ms;
      const now = ms / 1000;
      if (canvas.clientWidth !== w || canvas.clientHeight !== h) size();
      list = list.filter((b) => now - b.born < b.life);
      if (now > next) {
        launch(now);
        if (scene && Math.random() < 0.35) launch(now + 0.25);
        const d = new Date(), party = d.getMonth() === 0 && d.getDate() === 1; // el 1 de enero, el doble
        if (scene && party) launch(now + 0.4);
        next = now + (scene ? 0.4 + Math.random() * 0.8 : 1.6 + Math.random() * 2);
      }
      paint(now);
    }
    // En el login, cada clic en el fondo lanza uno más (no interfiere con el formulario)
    const click = (e) => { if (list.length < 14 && !e.target.closest?.("[data-xa-card]")) { const r = canvas.getBoundingClientRect(); launch(performance.now() / 1000, e.clientX - r.left, e.clientY - r.top); } };
    size();
    window.addEventListener("resize", size);
    if (!still) { raf = requestAnimationFrame(loop); if (scene) document.addEventListener("pointerdown", click, { passive: true }); }
    return () => { dead = true; cancelAnimationFrame(raf); window.removeEventListener("resize", size); document.removeEventListener("pointerdown", click); };
  }

  // ---------------- Adornos: colgantes, globos y mesa de fiesta ----------------
  const balloon = (c, d) => `<path fill="none" stroke="#fff3c9" stroke-opacity=".7" stroke-width="1.4" d="M0 32q-7 16 0 32t-2 34"/><path fill="${c}" d="M0-34C24-34 28-10 20 8 14 22 6 26 0 30-6 26-14 22-20 8-28-10-24-34 0-34z"/><path fill="${d}" d="M0-34C24-34 28-10 20 8 14 22 6 26 0 30 14 10 16-14 0-34z"/><path fill="${d}" d="M-5 35L0 28 5 35z"/><ellipse cx="-10" cy="-18" rx="4" ry="8" fill="#fff" opacity=".55" transform="rotate(20 -10 -18)"/>`;
  const BALLOONS = [["#ffd23f", "#e8ad12"], ["#ff5c93", "#d93a74"], ["#3fdcec", "#1fb2c6"], ["#a98bff", "#8160e0"]];
  const grapes = `<path fill="#5f9e3a" d="M0 14Q10-4 28 2 22 16 0 14z"/><path stroke="#7a5a2a" stroke-width="3" d="M0 16V4"/><g fill="#8fcf4d" stroke="#5f9e3a" stroke-width="1.5">${[[-20, 24], [0, 22], [20, 24], [-10, 37], [10, 37], [-19, 39], [19, 39], [0, 50], [-12, 52], [12, 52], [-5, 64], [6, 65]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9"/>`).join("")}</g>`;
  const disco = (() => {
    let t = "";
    for (let r = 0; r < 7; r++) for (let c = 0; c < 8; c++) {
      const y = -24 + r * 8, half = Math.sqrt(Math.max(0, 30 * 30 - y * y)), x = Math.sin((c / 7 - 0.5) * 2.6) * half;
      t += `<rect class="xa-tile" style="animation-delay:-${((r * 3 + c * 5) % 9) * 0.3}s" x="${(x - 3).toFixed(1)}" y="${(y - 3).toFixed(1)}" width="6" height="6" rx="1" fill="${HUES[(r * 2 + c) % 6]}"/>`;
    }
    return `<rect x="-5" y="0" width="10" height="8" fill="#ffd23f"/><g transform="translate(0 38)"><circle r="31" fill="#6a5aa8"/>${t}<path fill="#fff" opacity=".9" d="M-12-24Q-11-15-3-14-11-13-12-4-13-13-21-14-13-15-12-24z"/></g>`;
  })();
  const pend = `<path fill="#ffd23f" transform="translate(0 38)" d="M0-32L9-11 31-10 14 4 20 26 0 14-20 26-14 4-31-10-9-11z"/><path fill="#e8ad12" transform="translate(0 38)" d="M0-32L9-11 0 0zM31-10L14 4 0 0zM20 26L0 14 0 0zM-20 26L-14 4 0 0zM-31-10L-9-11 0 0z"/>`;
  const curl = (c) => `<path fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" d="M0 0q22 7 0 15t0 15 0 15 0 15 0 13"/>`;
  const HANG = [disco, curl("#ff5c93"), pend, grapes, curl("#3fdcec"), disco, pend, curl("#ffd23f")];

  const flute = (r) => `<g transform="rotate(${r})"><path fill="#fff" fill-opacity=".28" stroke="#fff6dc" stroke-width="2.5" d="M-19-96H19L15-30Q12-8 0-8-12-8-15-30z"/><path fill="#ffd23f" d="M-17-72H17L14.5-30Q12-10 0-10-12-10-14.5-30z"/><g fill="#fff8dd"><circle class="xa-fizz" cx="-6" cy="-24" r="2.5"/><circle class="xa-fizz" style="animation-delay:-.7s" cx="5" cy="-20" r="2"/><circle class="xa-fizz" style="animation-delay:-1.3s" cx="0" cy="-30" r="3"/></g><path stroke="#fff6dc" stroke-width="4" stroke-linecap="round" d="M0-8V34M-17 36H17"/></g>`;
  const hat = (a, b, c) => `<path fill="${a}" d="M0-86L36 0Q0 12-36 0z"/><path fill="${b}" d="M-9-64L14-52 19-40-15-50zM-22-34L27-20 33-6-28-19z"/><circle cy="-88" r="10" fill="${c}"/><path fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 9" d="M-34 2Q0 14 34 2"/>`;
  const bottle = `<g transform="rotate(16)"><path fill="#1f6b45" d="M-13-150H13V-112Q32-94 32-66V0H-32V-66Q-32-94-13-112z"/><path fill="#ffd23f" d="M-15-154H15V-118H-15z"/><path fill="#fff6dc" d="M-32-62H32V-26H-32z"/><path fill="#d79a10" d="M0-58l4 9 10 1-7 6 2 10-9-5-9 5 2-10-7-6 10-1z"/><path fill="#fff" opacity=".25" d="M-24-66q0-22 12-34v96h-12z"/></g><path fill="#c9d3ea" d="M-58-54H58L46 40H-46z"/><path fill="#e9eefb" d="M-58-54H-26L-22 40H-46z"/><path fill="#9facd0" d="M-64-62H64v13H-64z"/><g fill="#f4f8ff"><rect x="-46" y="-78" width="22" height="20" rx="4" transform="rotate(-12 -35 -68)"/><rect x="-6" y="-76" width="20" height="18" rx="4"/><rect x="28" y="-77" width="22" height="20" rx="4" transform="rotate(14 39 -67)"/></g>`;
  const gift = (c, r) => `<path fill="${c}" d="M-34-48H34V0H-34z"/><path fill="${r}" d="M-7-48H7V0H-7zM-39-60H39v14H-39z"/><path fill="none" stroke="${r}" stroke-width="7" d="M0-62C-34-62-30-92 0-64 30-92 34-62 0-62z"/>`;
  const bunch = (list, colors = BALLOONS) => list.map(([x, y, s, c, d], i) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="xa-float" style="animation-delay:-${i * 1.1}s">${balloon(...colors[c])}</g></g>`).join("");
  const HAT = hat("#ff5c93", "#ffd23f", "#3fdcec");
  const LEFT = bunch([[52, 96, 1.25, 0], [116, 66, 1.35, 1], [176, 104, 1.15, 3]]) + at(62, 262, 0.95, HAT) + `<g class="xa-toast">${at(148, 224, 1, flute(13))}</g><g class="xa-toast xa-toast2">${at(204, 224, 1, flute(-13))}</g>` + at(110, 206, 0.8, grapes);
  const RIGHT = bunch([[66, 104, 1.15, 2], [128, 62, 1.35, 0], [190, 98, 1.25, 1]]) + at(158, 222, 0.98, bottle) + at(48, 262, 0.95, gift("#7d4fd1", "#ffd23f")) + at(230, 262, 0.62, HAT);

  const looks = {
    nuevo: {
      hues: HUES, scene: city, balloons: BALLOONS, hang: HANG, left: LEFT, right: RIGHT,
      plane: { flag: "#ffd23f", text: "#2a1650", words: (y) => `¡FELIZ ${y}!`, size: 19, body: "#ff5c93", wing: "#c42d68", trim: "#fff3c9", nose: "#ffd23f" },
    },
  };

  // Dos arreglos en las esquinas de abajo; content.js mantiene --left al borde del menú lateral
  function party(host, kind, still, style) {
    const look = looks[style] || looks.nuevo;
    const el = document.createElement("div");
    el.className = `xa-party xa-party-${kind}${still ? " xa-still" : ""}`;
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = svg("0 0 260 270", look.left) + svg("0 0 260 270", look.right);
    host.appendChild(el);
    return { canvas: el, destroy: () => el.remove() };
  }

  function mount(host, kind, still, style) {
    const look = looks[style] || looks.nuevo;
    const el = document.createElement("div");
    el.className = `xa-sky xa-candy xa-art-nuevo${look === looks.nuevo ? "" : " xa-art-" + style} xa-candy-${kind}${still ? " xa-still" : ""}`;
    el.setAttribute("aria-hidden", "true");
    // Marcado estático, sin ningún dato de la página
    el.innerHTML = `<canvas class="xa-fw"></canvas>` + (kind === "scene"
      ? svg("0 0 1600 900", look.scene(), 'class="xa-candy-bg" preserveAspectRatio="xMidYMax slice"') +
        [[6, 34, 30], [17, 24, 38], [26, 44, 33], [45, 20, 41], [58, 26, 36], [71, 40, 31], [83, 22, 40], [94, 32, 35]].map(([x, s, d], i) => `<em style="left:${x}%;width:${s}px;animation-duration:${d}s;animation-delay:-${i * 7.3}s">${i % 2 ? svg("-30 -38 60 140", balloon(...look.balloons[(i >> 1) % 4])) : lantern}</em>`).join("") +
        [[4, 60], [11, 150], [20, 40], [29, 105], [70, 110], [79, 45], [88, 135], [96, 70]].map(([x, l], i) => `<i style="left:${x}%;--l:${l}px;animation-delay:-${(i * 0.9).toFixed(1)}s">${svg("-34 -4 68 92", look.hang[i])}</i>`).join("")
      : "<b></b><b></b><u></u>");
    host.appendChild(el);
    const stop = fireworks(el.firstChild, kind, still, look.hues);
    return { canvas: el, destroy() { stop(); el.remove(); } };
  }

  const PLANE = (c) => svg("0 -14 262 62", `<path fill="none" stroke="#fff3c9" stroke-width="1.5" d="M158 10l28 10-28 14"/><path fill="${c.flag}" d="M4 6q38-7 77 0t77 2v28q-38 5-77-2T4 36l12-15z"/><text x="87" y="${20.5 + c.size * 0.4}" text-anchor="middle" font-family="Trebuchet MS, Arial, sans-serif" font-weight="700" font-size="${c.size}" fill="${c.text}" textLength="124">${c.words(year())}</text><path fill="${c.body}" d="M184 14l-6-20h12l12 14 34-2q20 2 20 14t-20 14h-24q-18-2-28-20z"/><path fill="${c.trim}" d="M224 7q10-1 16 7h-18zM184 14l-6-20h6l10 17z"/><path fill="${c.wing}" d="M204 20h28l-20 20h-10z"/><path stroke="#fff3c9" stroke-width="2.5" stroke-linecap="round" d="M258 6v30"/><circle cx="257" cy="21" r="3.5" fill="${c.nose}"/>`);
  function plane(host, kind, style) {
    const el = document.createElement("div");
    el.className = "xa-sleigh xa-plane xa-sleigh-" + kind;
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = PLANE((looks[style] || looks.nuevo).plane);
    host.appendChild(el);
    return { canvas: el, destroy: () => el.remove() };
  }

  window.XA_NEWYEAR = { mount, plane, party, message, year, looks, parts: { at, svg, rnd, sign, year, buildings, wheel, clock, HUES, balloon, curl, grapes, pend, flute, hat, gift, bottle, bunch } };
})();
