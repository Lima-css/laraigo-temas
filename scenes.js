// Estilos ilustrados: Tejido nórdico, Papel recortado, Gala dorada y Retro 60. Dibujos propios en SVG.
// XA_SCENES.mount(contenedor, "scene" | "strip", quieto, estilo) tiene la misma interfaz que XA_SKY.
// XA_SLEIGH.mount(contenedor, "scene" | "strip") cruza el cielo con el trineo de Santa.
(() => {
  "use strict";
  const at = (x, y, s, body, r = 0) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(${r})">${body}</g>`;
  const rnd = (i, k = 1) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
  const star = (r, q = 0.42) => {
    let d = "";
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5 - Math.PI / 2, l = i % 2 ? r * q : r;
      d += (i ? "L" : "M") + (Math.cos(a) * l).toFixed(1) + " " + (Math.sin(a) * l).toFixed(1);
    }
    return d + "z";
  };
  const svg = (box, body, extra = "") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" ${extra}>${body}</svg>`;

  // ---------------- Papel recortado ----------------
  const SH = `<defs><filter id="xaps" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="7" stdDeviation="6" flood-color="#10211b" flood-opacity=".42"/></filter></defs>`;
  const F = 'filter="url(#xaps)"';
  const ptree = (h, a, b) => {
    let s = `<path fill="#7a4b2e" d="M-6-20h12V0h-12z"/>`;
    for (const [w, y] of [[0.34, -0.06], [0.27, -0.33], [0.19, -0.6]]) {
      const t = (y - 0.4) * h, W = w * h, Y = y * h;
      s += `<path fill="${a}" d="M0 ${t}L${-W} ${Y}H0z"/><path fill="${b}" d="M0 ${t}L${W} ${Y}H0z"/>`;
    }
    return `<g ${F}>${s}</g>`;
  };
  const phouse = (c, r) => `<g ${F}><path fill="#7a4b2e" d="M18-104h14v30H18z"/><path fill="${c}" d="M-40-62L0-100 40-62V0h-80z"/><path fill="${r}" d="M-52-54L0-108 52-54 42-46 0-88-42-46z"/><path fill="#ffd789" d="M-25-44h18v20h-18zM8-44h18v20H8z"/><path fill="${r}" d="M-9-18H9V0H-9z"/></g>`;
  const pman = `<g ${F}><circle cy="-26" r="28" fill="#fff"/><circle cy="-70" r="21" fill="#fff"/><path fill="#c8472f" d="M-22-58q22 14 44 0v10q-6 4-12 5l4 22-12 1-3-22q-12 0-21-6zM-24-86H24v7h-48zM-15-112h30v28h-30z"/><path fill="#f0b950" d="M-1-73l24 5-24 4z"/><circle cx="-8" cy="-76" r="2.8" fill="#143d36"/><circle cx="7" cy="-76" r="2.8" fill="#143d36"/><circle cy="-30" r="3" fill="#143d36"/><circle cy="-16" r="3" fill="#143d36"/></g>`;
  function papel() {
    let s = SH + `<rect width="1600" height="900" fill="#143d36"/>`;
    for (const [r, c] of [[690, "#1b4c42"], [550, "#24604f"], [410, "#2f7560"]]) s += `<circle cx="800" cy="420" r="${r}" fill="${c}" ${F}/>`;
    s += `<circle cx="1250" cy="190" r="78" fill="#fbf1dc" ${F}/><circle cx="1230" cy="172" r="12" fill="#efe2c4"/><circle cx="1272" cy="210" r="17" fill="#efe2c4"/>`;
    s += `<path fill="#7fb09c" ${F} d="M0 640Q300 500 620 620T1230 570T1600 610V900H0z"/>`;
    [60, 190, 330, 480, 1090, 1240, 1400, 1540].forEach((x, i) => { s += at(x, 670 + (i % 3) * 12, 1, ptree(190 + (i % 3) * 38, "#2f7560", "#24604f")); });
    s += `<path fill="#d5e3d3" ${F} d="M0 720Q420 610 840 705T1600 670V900H0z"/>`;
    s += at(385, 728, 1.25, phouse("#c8472f", "#fbf1dc")) + at(505, 735, 1, phouse("#f0b950", "#fbf1dc")) + at(1110, 728, 1.3, phouse("#e8dcc0", "#c8472f")) + at(1225, 732, 0.95, phouse("#5c9a86", "#fbf1dc"));
    s += at(150, 830, 1, ptree(370, "#1c5446", "#143d36")) + at(1450, 830, 1, ptree(400, "#1c5446", "#143d36"));
    s += `<path fill="#fbf1dc" ${F} d="M0 815Q470 735 900 812T1600 780V900H0z"/>`;
    return s + at(300, 868, 1, ptree(150, "#c8472f", "#a93822")) + at(1300, 862, 1, ptree(165, "#c8472f", "#a93822")) + at(1190, 868, 1, pman) + at(420, 874, 0.8, ptree(110, "#f0b950", "#d99a2c"));
  }

  // ---------------- Gala dorada ----------------
  const GOLD = "#d6ac57";
  const waves = (w, h, rows, step = 130) => {
    let s = "";
    for (let r = rows - 1; r >= 0; r--) for (let c = -1; c * step < w + step; c++)
      for (let k = 5; k > 0; k--) s += `<circle cx="${c * step + (r % 2) * (step / 2)}" cy="${h + 20 - r * step * 0.385}" r="${k * step * 0.1}" fill="#052a22" stroke="${GOLD}" stroke-width="1.6"/>`;
    return s;
  };
  const gtree = (() => {
    let s = "";
    for (let i = 0; i < 9; i++) { const y = -40 - i * 34, w = 118 - i * 12.5; s += `<path d="M${-w} ${y}Q0 ${y + 34} ${w} ${y}L0 ${y - 46}z" fill="#07382d"/><circle cx="${-w}" cy="${y}" r="4.5" fill="#fbe9b4"/><circle cx="${w}" cy="${y}" r="4.5" fill="#fbe9b4"/>`; }
    return `<path d="M0 0V-40" stroke-width="6"/>${s}<path fill="#f4d88d" transform="translate(0 -372)" d="${star(24)}"/>`;
  })();
  function gala() {
    let s = `<defs><radialGradient id="xaem" cy=".45"><stop stop-color="#0f5a48"/><stop offset="1" stop-color="#03211b"/></radialGradient></defs><rect width="1600" height="900" fill="url(#xaem)"/>`;
    for (let i = 0; i <= 56; i++) {
      const a = (Math.PI * i) / 56, o = i % 2, c = Math.cos(a), n = Math.sin(a);
      s += `<path stroke="${GOLD}" stroke-width="${o ? 1 : 2}" opacity="${o ? 0.3 : 0.6}" d="M${800 + c * 420} ${n * 80 - 10}L${800 + c * (o ? 980 : 860)} ${n * (o ? 420 : 340) - 10}"/>`;
    }
    s += `<g stroke="${GOLD}" stroke-width="2.5">${at(250, 800, 1.25, gtree)}${at(1350, 800, 1.25, gtree)}${at(440, 800, 0.8, gtree)}${at(1160, 800, 0.8, gtree)}</g>`;
    return s + waves(1600, 900, 4);
  }
  const spark = (c) => `<path fill="${c}" d="M0-30Q3-3 30 0 3 3 0 30-3 3-30 0-3-3 0-30z"/>`;

  // ---------------- Retro 60 ----------------
  const burst = (r, c, tip = "#fff4dc") => {
    let t = "";
    for (let i = 0; i < 8; i++) { const l = i % 2 ? r * 0.6 : r; t += `<g transform="rotate(${i * 45})"><path stroke="${c}" stroke-width="${r / 18}" d="M0 0V${-l}"/><circle cy="${-l}" r="${i % 2 ? r / 16 : r / 11}" fill="${i % 2 ? c : tip}"/></g>`; }
    return t + `<path fill="${c}" transform="scale(${r / 60})" d="M0-14L4-4 14 0 4 4 0 14-4 4-14 0-4-4z"/>`;
  };
  const rtree = (h, w, p) => {
    let t = `<path stroke="#3a2a24" stroke-width="7" d="M0 0V-40"/>`;
    for (let i = 0; i < 6; i++) {
      const a = i / 6, b = (i + 1) / 6, y1 = -h * (1 - a) - 34, y2 = -h * (1 - b) - 34;
      t += `<path fill="${p[i % p.length]}" d="M${-w * a} ${y1}H${w * a}L${w * b} ${y2}H${-w * b}z"/>`;
      for (let k = 0; k < i; k++) t += `<circle cx="${(k - (i - 1) / 2) * w * 0.3}" cy="${(y1 + y2) / 2}" r="${w / 15}" fill="${p[(i + 1) % p.length]}"/>`;
    }
    return t + at(0, -h - 44, 0.42, burst(60, "#f2b33d"));
  };
  const RT = ["#1d6f73", "#c9d65b", "#2d8c86"], RC = ["#ef6a4c", "#f2b33d", "#f78f6f"], RM = ["#ef6a4c", "#f2b33d", "#fff4dc"];
  const rhouse = `<path fill="#ef6a4c" d="M-90-70L20-118 90-78V0H-90z"/><path fill="#fff4dc" d="M-112-74L20-128 112-74 104-62 20-112-106-62z"/><path fill="#f2b33d" d="M-72-52h44v30h-44zM42-52h32v30H42z"/><path fill="#1d6f73" d="M-8-54h30V0H-8z"/><circle cx="15" cy="-26" r="3" fill="#f2b33d"/>`;
  function retro() {
    let s = `<rect width="1600" height="900" fill="#9ed8cf"/>`;
    for (const [x, y, a, b, c] of [[230, 240, 380, 200, "#b9e5dc"], [1350, 330, 400, 230, "#b9e5dc"], [780, 120, 430, 140, "#8accc2"]])
      s += `<path fill="${c}" d="M${x - a} ${y}C${x - a} ${y - b} ${x - a * 0.2} ${y - b * 1.1} ${x + a * 0.3} ${y - b * 0.7}S${x + a * 1.1} ${y + b * 0.3} ${x + a * 0.6} ${y + b * 0.8} ${x - a} ${y + b} ${x - a} ${y}z"/>`;
    s += `<path fill="#fff4dc" d="M0 760Q400 680 830 760T1600 725V900H0z"/>` + at(560, 790, 1.05, rhouse);
    s += at(130, 815, 1, rtree(390, 104, RT)) + at(330, 840, 1, rtree(290, 82, RC)) + at(1470, 830, 1, rtree(430, 112, RM)) + at(1260, 845, 1, rtree(300, 84, RT)) + at(1090, 825, 1, rtree(200, 58, RC));
    return s + `<path fill="#fffaf0" d="M0 835Q480 790 960 845T1600 815V900H0z"/>`;
  }

  // ---------------- Colgantes: nacen en (0,0) y ocupan 68 x 76 ----------------
  const cuff = (c) => `<rect x="-15" y="6" width="30" height="14" rx="6" fill="${c}"/>`;
  const HANG = {
    nordico: [
      `<path fill="#1f4a3a" d="M-12 14H12V46q18 4 18 14t-12 10H2q-14 0-14-14z"/><path fill="none" stroke="#f7efe2" stroke-width="3" stroke-dasharray="4 3" d="M-11 32H11M-11 40H12"/>${cuff("#f7efe2")}`,
      `<circle cy="36" r="24" fill="#f7efe2"/><g stroke="#dccdb4" stroke-width="2.5" stroke-linecap="round"><path d="M-14 24l6 8M8 18l-3 9M-4 46l5 10M12 40l9 3M-20 40l9 1M2 32l4 5"/></g>`,
      `<path fill="#f7efe2" d="M-13 14H13V44q0 26-14 26T-13 46z"/><path fill="#f7efe2" d="M10 40q14-16 20-6t-18 26z"/><path fill="#a8202c" transform="translate(0 38) scale(.8)" d="M0 14C-20 0-12-12 0-3 12-12 20 0 0 14z"/>${cuff("#e3a93f")}`,
      `<path fill="#e3a93f" d="M-26 52q0-34 26-34t26 34z"/><path fill="none" stroke="#a8202c" stroke-width="4" d="M-24 44l8-8 8 8 8-8 8 8 8-8 7 8"/><rect x="-30" y="50" width="60" height="15" rx="7" fill="#f7efe2"/><circle cy="14" r="10" fill="#f7efe2"/>`,
    ],
    papel: [
      `<path fill="#f0b950" transform="translate(0 34)" d="${star(32)}"/><path fill="#d99a2c" transform="translate(0 34)" d="M0-32L7.9-10.9 0 0zM30.4-9.9L12.8 4.2 0 0zM18.8 25.9L0 13.4 0 0zM-18.8 25.9L-12.8 4.2 0 0zM-30.4-9.9L-7.9-10.9 0 0z"/>`,
      `<circle cy="36" r="28" fill="#c8472f"/><path fill="#a93822" d="M0 8a28 28 0 0 1 0 56q-14-28 0-56z"/><path fill="#fbf1dc" d="M-27 30q27 10 54 0v10q-27 10-54 0z"/><rect x="-6" y="0" width="12" height="9" fill="#f0b950"/>`,
      `<path fill="#fbf1dc" d="M0 4q20 2 20 30 0 14 9 20h-58q9-6 9-20Q-20 6 0 4z"/><path fill="#e2d2ae" d="M0 4q20 2 20 30 0 14 9 20H4q8-26-4-50z"/><circle cy="60" r="7" fill="#f0b950"/>`,
    ],
    gala: [
      `<circle cy="38" r="28"/><path d="M-28 38H28M-25 26H25M-25 50H25M-18 26L-9 50 0 26 9 50 18 26"/>`,
      `<path d="M0 8C26 22 26 46 0 76-26 46-26 22 0 8zM0 8V76M0 8C12 24 12 46 0 76-12 46-12 24 0 8M-19 30H19M-18 46H18"/>`,
      `<circle cy="38" r="27"/><circle cy="38" r="20"/><path fill="#f4d88d" stroke="none" transform="translate(0 38)" d="${star(17)}"/>`,
    ].map((b) => `<g fill="#0a4637" stroke="#e6c473" stroke-width="2.2">${b}</g><rect x="-6" y="0" width="12" height="9" fill="#e6c473"/>`),
    retro: [
      `<path fill="#ef6a4c" d="M0 4C30 24 26 44 0 76-26 44-30 24 0 4z"/><path fill="#fff4dc" d="M-20 34H20L17 44H-17z"/><circle cy="24" r="5" fill="#f2b33d"/>`,
      `<circle cy="36" r="28" fill="#1d6f73"/><path fill="#c9d65b" d="M-28 36a28 28 0 0 0 56 0z"/><path fill="#fff4dc" d="M-28 31H28v10H-28z"/>`,
      `<path fill="#f2b33d" d="M0 4L24 38 0 74-24 38z"/><path fill="#ef6a4c" d="M0 20L13 38 0 57-13 38z"/><circle cy="38" r="5" fill="#fff4dc"/>`,
    ],
  };

  const SCENE = { papel, gala, retro };
  const FLOAT = {
    papel: [],
    nordico: [],
    gala: Array.from({ length: 34 }, (_, i) => [rnd(i, 4) * 98, rnd(i, 5) * 68, 8 + rnd(i, 6) * 24, spark("#f4d88d"), "tw", 1.6 + rnd(i, 7) * 3]),
    retro: [[8, 13, 120, "#ef6a4c"], [22, 27, 76, "#1d6f73"], [30, 7, 62, "#f2b33d"], [67, 8, 76, "#ef6a4c"], [81, 26, 72, "#1d6f73"], [93, 12, 126, "#f2b33d"]].map(([x, y, s, c], i) => [x, y, s, burst(27, c), i % 2 ? "sl" : "sr", 26 + i * 5]),
  };

  function mount(host, kind, still, style) {
    const el = document.createElement("div");
    el.className = `xa-sky xa-candy xa-art-${style} xa-candy-${kind}${still ? " xa-still" : ""}`;
    el.setAttribute("aria-hidden", "true");
    // Marcado estático, sin ningún dato de la página
    if (kind === "scene") {
      const H = HANG[style];
      el.innerHTML = (SCENE[style] ? svg("0 0 1600 900", SCENE[style](), 'class="xa-candy-bg" preserveAspectRatio="xMidYMax slice"') : "") +
        FLOAT[style].map(([x, y, s, b, a, d], i) => `<s class="xa-${a}" style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;width:${s.toFixed(0)}px;height:${s.toFixed(0)}px;animation-duration:${d.toFixed(1)}s;animation-delay:-${((i * 1.7) % 9).toFixed(1)}s">${svg("-32 -32 64 64", b)}</s>`).join("") +
        [[4, 95], [11, 180], [19, 60], [28, 130], [71, 115], [80, 55], [88, 175], [96, 90]].map(([x, l], i) => `<i style="left:${x}%;--l:${l}px;animation-delay:-${(i * 0.9).toFixed(1)}s">${svg("-34 -14 68 92", H[i % H.length])}</i>`).join("");
    } else {
      el.innerHTML = "<b></b><b></b><u></u>";
    }
    host.appendChild(el);
    return { canvas: el, destroy: () => el.remove() };
  }

  // Trineo: silueta de un solo color (currentColor)
  const deer = `<path d="M2 26q-3-9 6-11l22-1 9-10q3-3 7-1l6 3-1 4-7 1-5 8q-1 6-7 7l8 5 3 9-3 1-4-8-12-6-9 0-6 6 1 9-3 0-3-10 5-7zM42 4q-7-3-8-10M37-2l-6-1M44 3q1-7 7-9M47-3l-1-5" fill="currentColor" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`;
  const SLEIGH = svg("-4 -22 262 76", `<g><path fill="currentColor" d="M4 4q14 2 14 16h44q3-10 11-12l1 4q-6 4-6 16 0 14-14 14H24Q8 42 8 24 8 12 4 4z"/><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" d="M10 50H66q10 0 10-8M24 42v8M52 42v8"/><circle cx="24" cy="6" r="14" fill="currentColor"/><path fill="currentColor" d="M38 22q0-18 12-18t13 18z"/><circle cx="51" cy="-4" r="7" fill="currentColor"/><path fill="currentColor" d="M44-6q2-13 12-12l-6 3 8 8z"/><path d="M60 12L110 14 214 10" fill="none" stroke="currentColor" stroke-width="1.3"/></g>${at(92, 8, 1, deer)}${at(148, 4, 1, deer)}${at(204, 0, 1, deer)}`);
  window.XA_SLEIGH = {
    mount(host, kind) {
      const el = document.createElement("div");
      el.className = "xa-sleigh xa-sleigh-" + kind;
      el.setAttribute("aria-hidden", "true");
      el.innerHTML = SLEIGH;
      host.appendChild(el);
      return { canvas: el, destroy: () => el.remove() };
    },
  };
  window.XA_SCENES = { mount, parts: { at, star, svg, rnd, SH, ptree, phouse, pman, waves, gtree, burst, rtree, rhouse, RT, RC, RM } };
})();
