// Estilo "Dulce Navidad": escena ilustrada en SVG (árboles, casa de jengibre, bastones, regalos). Dibujos propios.
// XA_CANDY.mount(contenedor, "scene" | "strip", quieto) tiene la misma interfaz que XA_SKY.
(() => {
  "use strict";
  const at = (x, y, s, body, r = 0) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(${r})">${body}</g>`;

  // Todas las piezas nacen del punto (0,0), centrado en su base
  function tree(a, b, balls) {
    let s = `<path fill="#b9785a" d="M-14-40h28V0h-28z"/>`;
    [[130, -30], [108, -108], [82, -182], [54, -248]].forEach(([w, y], i) => {
      const q = `q${-w / 4} 26 ${-w / 2} 0`;
      s += `<path fill="${i % 2 ? b : a}" d="M0 ${y - 118}Q${w * 0.45} ${y - 50} ${w} ${y}${q.repeat(4)}Q${-w * 0.45} ${y - 50} 0 ${y - 118}Z"/>`;
      s += `<path fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" d="M${w} ${y}${q.repeat(4)}"/>`;
      for (let k = -1; k <= 1; k++) s += `<circle class="xa-tw" cx="${(k * w) / 2}" cy="${y + 4}" r="9" fill="${balls[(i + k + 4) % balls.length]}"/><circle cx="${(k * w) / 2 - 3}" cy="${y + 1}" r="2.5" fill="#fff" opacity=".8"/>`;
    });
    return s + `<path fill="#ffc861" d="M0-398l9 19 21 3-15 15 4 21-19-10-19 10 4-21-15-15 21-3z"/>`;
  }
  const cane = (c) => `<path fill="none" stroke="#fff" stroke-width="17" stroke-linecap="round" d="M0 0V-92a25 25 0 0 1 50 0v10"/><path fill="none" stroke="${c}" stroke-width="17" stroke-dasharray="11 12" d="M0 0V-92a25 25 0 0 1 50 0v10"/>`;
  const gift = (w, h, c, r) => `<rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="5" fill="${c}"/><path fill="${r}" d="M-8 ${-h}H8V0H-8z"/><rect x="${-w / 2 - 5}" y="${-h - 4}" width="${w + 10}" height="18" rx="4" fill="${c}" stroke="#fff" stroke-opacity=".45" stroke-width="2"/><path fill="${r}" d="M-8 ${-h - 4}H8v18H-8z"/><path fill="none" stroke="${r}" stroke-width="8" stroke-linejoin="round" d="M0 ${-h - 6}c-40-4-34-36-12-26 9 4 12 16 12 26 0-10 3-22 12-26 22-10 28 22-12 26"/>`;
  const man = `<g stroke="#c4814f" stroke-width="25" stroke-linecap="round"><path d="M-14-14L-5-46M14-14L5-46M-30-66L30-66"/></g><rect x="-17" y="-76" width="34" height="42" rx="14" fill="#c4814f"/><circle cy="-98" r="25" fill="#c4814f"/><g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M-10-92q10 9 20 0M-23-10q9 6 18 2M23-10q-9 6-18 2M-33-75q5 9 0 18M33-75q-5 9 0 18"/></g><circle cx="-8" cy="-103" r="3" fill="#fff"/><circle cx="8" cy="-103" r="3" fill="#fff"/><circle cy="-64" r="4" fill="#ff5f93"/><circle cy="-50" r="4" fill="#ff5f93"/>`;
  const house = (() => {
    let drops = "";
    for (let i = 0; i < 8; i++) drops += `<circle cx="${-88 + i * 25}" cy="-106" r="10" fill="${i % 2 ? "#ff9dbd" : "#fff"}"/>`;
    return `<path fill="#a9663c" d="M42-190h26v60H42z"/><path fill="#fff" d="M37-196h36v13a9 9 0 0 1-18 0 9 9 0 0 1-18 0z"/><path fill="#cf8d5b" d="M-85-108L0-184 85-108V0H-85z"/><path fill="#f0749f" d="M-112-100L0-206 112-100 96-88 0-176-96-88z"/><path fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" d="M-112-100L0-206 112-100"/>${drops}<path fill="#d1386f" d="M-20 0v-52a20 20 0 0 1 40 0V0z"/><path fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="1 9" stroke-linecap="round" d="M-27 0v-52a27 27 0 0 1 54 0V0"/><circle cx="11" cy="-28" r="3.5" fill="#ffd98a"/><g fill="#ffe39b" stroke="#fff" stroke-width="5"><rect x="-68" y="-62" width="30" height="30" rx="4"/><rect x="38" y="-62" width="30" height="30" rx="4"/><circle cy="-126" r="13"/></g>`;
  })();
  const bauble = (c, k) => {
    const deco = [`<path fill="none" stroke="#fff" stroke-width="4" d="M-27 44q9-9 18 0t18 0 18 0"/>`, `<path fill="#fff" d="M0 60C-22 44-13 30 0 40 13 30 22 44 0 60Z"/>`, `<g fill="#fff"><circle cx="-12" cy="38" r="3.5"/><circle cx="8" cy="34" r="3.5"/><circle cx="-2" cy="52" r="3.5"/><circle cx="16" cy="50" r="3.5"/></g>`][k % 3];
    return `<path fill="#ffc861" d="M-7 9H7v9H-7z"/><circle cy="46" r="29" fill="${c}"/>${deco}<ellipse cx="-11" cy="31" rx="6" ry="4" fill="#fff" opacity=".7" transform="rotate(-35 -11 31)"/><path fill="none" stroke="#d1386f" stroke-width="5" stroke-linejoin="round" d="M0 8c-26 0-24-20-10-15 7 2 10 9 10 15 0-6 3-13 10-15 14-5 16 15-10 15"/>`;
  };

  const PINKS = ["#ffffff", "#ffc861", "#d1386f", "#ff8fb4"];
  function scene() {
    let bokeh = "", stripes = "";
    for (let i = 0; i < 16; i++) stripes += `<path fill="#ffcfdf" d="M${i * 100} 0h50v900h-50z"/>`;
    for (let i = 0; i < 26; i++) bokeh += `<circle cx="${(i * 397) % 1600}" cy="${(i * 211) % 620}" r="${8 + ((i * 7) % 26)}" fill="#fff" opacity="${0.18 + (i % 4) * 0.07}"/>`;
    return `<rect width="1600" height="900" fill="#ffdbe7"/>${stripes}${bokeh}
      ${at(520, 730, 0.62, tree("#ffb3cb", "#ffa3c0", PINKS))}${at(1010, 725, 0.55, tree("#ffb3cb", "#ffa3c0", PINKS))}${at(40, 740, 0.8, tree("#ffb3cb", "#ffa3c0", PINKS))}${at(1575, 745, 0.85, tree("#ffb3cb", "#ffa3c0", PINKS))}
      <path fill="#fff1f6" d="M0 720Q300 660 700 715T1600 700V900H0z"/>
      ${at(1180, 760, 1.05, house)}
      ${at(1400, 800, 1.18, tree("#e8648f", "#dc4f80", ["#ffffff", "#ffc861", "#ffc4d7"]))}
      ${at(250, 800, 1.3, tree("#f07ba1", "#e5668f", ["#ffffff", "#ffc861", "#b32a60"]))}
      <path fill="#fff" d="M0 795Q420 745 860 800T1600 780V900H0z"/>
      ${at(92, 838, 1, gift(92, 74, "#d1386f", "#ffe0ea"))}${at(176, 850, 0.9, gift(70, 54, "#ffc861", "#d1386f"))}${at(400, 838, 1, gift(84, 86, "#ff9dbd", "#fff"))}
      ${at(478, 842, 1, man)}${at(565, 846, 0.95, cane("#e5487f"))}${at(1040, 838, 1, cane("#e5487f"), -6)}${at(1300, 846, 0.92, man)}${at(1500, 850, 1, gift(96, 70, "#b32a60", "#ffc861"))}
      <path fill="#ffe7ef" d="M0 868Q400 838 800 866T1600 856V900H0z"/>`;
  }
  const svg = (box, body, extra = "") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" ${extra}>${body}</svg>`;

  function mount(host, kind, still) {
    const el = document.createElement("div");
    el.className = "xa-sky xa-candy xa-candy-" + kind + (still ? " xa-still" : "");
    el.setAttribute("aria-hidden", "true");
    // Marcado estático, sin ningún dato de la página
    if (kind === "scene") {
      const drops = [[4, 90], [11, 170], [19, 60], [28, 125], [70, 110], [79, 55], [88, 165], [95, 85]];
      el.innerHTML = svg("0 0 1600 900", scene(), 'class="xa-candy-bg" preserveAspectRatio="xMidYMax slice"') +
        drops.map(([x, l], i) => `<i style="left:${x}%;--l:${l}px;animation-delay:-${i * 0.9}s">${svg("-34 -14 68 92", bauble(["#d1386f", "#ff8fb4", "#ffffff", "#f0749f"][i % 4] === "#ffffff" ? "#ffc861" : ["#d1386f", "#ff8fb4", "", "#f0749f"][i % 4], i))}</i>`).join("");
    } else {
      el.innerHTML = "<b></b><b></b><u></u>"; // dos juegos de luces alternas y el glaseado
    }
    host.appendChild(el);
    return { canvas: el, destroy: () => el.remove() };
  }

  window.XA_CANDY = { mount, parts: { at, tree, cane, gift, man, house, bauble, svg, PINKS } };
})();
