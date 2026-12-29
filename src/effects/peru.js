// Estilo "Perú": el Año Nuevo en blanco y rojo. Aporta sus dibujos y colores a newyear.js, que hace el resto.
// Dibujos propios: Andes, Machu Picchu, catedral, bandera, llamas, escarapela, chullo y cantuta.
(() => {
  "use strict";
  const { at, svg, rnd, sign, year, balloon, curl, grapes, pend, flute, hat, gift, bottle, bunch } = window.XA_NEWYEAR.parts;
  const RED = "#d91023", DEEP = "#a50d22", CREAM = "#fff6ec", GOLD = "#ffd97a";

  const peak = (x, y, w, h, body, snow) => {
    const L = x - w, R = x + w, b = y + h;
    return `<path fill="${body}" d="M${L} ${b}L${x - w * 0.36} ${y + h * 0.4} ${x - w * 0.22} ${y + h * 0.33} ${x} ${y} ${x + w * 0.2} ${y + h * 0.27} ${x + w * 0.34} ${y + h * 0.33} ${R} ${b}z"/>` +
      `<path fill="${snow}" d="M${x} ${y}L${x + w * 0.2} ${y + h * 0.27} ${x + w * 0.34} ${y + h * 0.33} ${x + w * 0.4} ${y + h * 0.4} ${x + w * 0.24} ${y + h * 0.37} ${x + w * 0.14} ${y + h * 0.47} ${x + w * 0.02} ${y + h * 0.34} ${x - w * 0.12} ${y + h * 0.5} ${x - w * 0.22} ${y + h * 0.37} ${x - w * 0.4} ${y + h * 0.46} ${x - w * 0.36} ${y + h * 0.4} ${x - w * 0.22} ${y + h * 0.33}z"/>`;
  };
  // Catedral de dos torres
  const tower = `<path fill="#f6dfd0" d="M-34 0V-190H34V0z"/><path fill="${CREAM}" d="M-34 0V-190H-6V0z"/><path fill="${RED}" d="M-42-190H42v-10H-42zM-38-118H38v-8H-38z"/><path fill="#f6dfd0" d="M-26-200H26v-52H-26z"/><path fill="${CREAM}" d="M-26-200H-4v-52h-22z"/><path fill="${RED}" d="M-32-252H32v-8H-32z"/><path fill="${CREAM}" d="M-24-260Q-22-296 0-300 22-296 24-260z"/><path fill="${GOLD}" d="M-2-300h4v-26h-4zM-9-318H9v4H-9z"/><path fill="${GOLD}" d="M-12-206v-24q0-14 12-14t12 14v24zM-10-134v-26q0-12 10-12t10 12v26zM-10-50v-30q0-12 10-12t10 12v30z"/>`;
  const church = `<path fill="${CREAM}" d="M-100 0V-140L0-186 100-140V0z"/><path fill="${RED}" d="M-108-138L0-190 108-138 104-128 0-178-104-128z"/><circle cy="-128" r="19" fill="${GOLD}"/><circle cy="-128" r="19" fill="none" stroke="${RED}" stroke-width="4"/><path fill="${DEEP}" d="M-26 0V-62Q-26-88 0-88T26-62V0z"/><path fill="${GOLD}" d="M-72-30v-34q0-12 11-12t11 12v34zM50-30v-34q0-12 11-12t11 12v34z"/>${at(-122, 0, 1, tower)}${at(122, 0, 1, tower)}`;
  const flag = `<path fill="${GOLD}" d="M-4 0V-352h8V0z"/><circle cy="-356" r="8" fill="${GOLD}"/><g class="xa-flag"><path fill="${RED}" d="M4-344q32-14 62 0v116q-30-14-62 0z"/><path fill="#fff" d="M66-344q30 14 60 0v116q-30 14-60 0z"/><path fill="${RED}" d="M126-344q30-14 62 0v116q-32-14-62 0z"/><path fill="none" stroke="#fff" stroke-width="2.5" d="M4-344q32-14 62 0 30 14 60 0 30-14 62 0v116q-32-14-62 0-30 14-60 0-30-14-62 0z"/></g>`;
  // Andenes y casas de piedra al pie del cerro
  const ruins = (() => {
    let s = "";
    for (let r = 0; r < 5; r++) {
      const w = 230 + r * 62, y = -118 + r * 30;
      s += `<path fill="${r % 2 ? "#7c0c1d" : "#8f1024"}" d="M${-w} ${y + 34}V${y}H${w}V${y + 34}z"/><path fill="#ffe3d3" d="M${-w} ${y}H${w}v5H${-w}z"/>`;
      for (let i = 0; i < 4 + r; i++) {
        const x = -w + 26 + rnd(i, r + 40) * (2 * w - 90);
        if (r < 4) s += `<path fill="#f3cdbd" d="M${x.toFixed(0)} ${y}v-18l14-13 14 13v18z"/><path fill="${GOLD}" d="M${(x + 10).toFixed(0)} ${y}v-13h8v13z"/>`;
      }
    }
    return s;
  })();
  const llama = `<path fill="#e9cdbd" d="M-28-50h11V0h-11zM22-50h11V0H22z"/><path fill="${CREAM}" d="M-58-84Q-74-86-72-70-66-62-58-66-58-48-44-46V0h12V-44H36V0H48V-50Q66-58 68-92 68-128 76-148L92-150Q106-152 104-164 102-174 88-176L78-182Q50-190 46-160 46-132 40-108 30-98 10-98H-30Q-52-98-58-84z"/><path fill="${CREAM}" d="M54-178Q48-200 56-206 64-196 63-180zM70-180Q68-202 77-206 83-194 79-178z"/><circle cx="82" cy="-166" r="3.4" fill="#3a0a12"/><path stroke="#3a0a12" stroke-width="2" stroke-linecap="round" fill="none" d="M103-163q-5 7-13 5"/><path fill="${RED}" d="M-34-99H24V-62Q-5-54-34-62z"/><path fill="#fff" d="M-34-90H24v6H-34zM-34-72l7-7 7 7 8-7 7 7 7-7 8 7 7-7 7 7v5l-7-7-7 7-8-7-7 7-7-7-8 7-7-7-7 7z"/><path fill="none" stroke="${GOLD}" stroke-width="4" stroke-dasharray="3 4" d="M-33-58Q-5-50 23-58"/><path fill="${RED}" d="M42-122L73-116 71-106 40-111z"/><circle cx="46" cy="-108" r="5" fill="#fff"/><circle cx="57" cy="-105" r="5" fill="${GOLD}"/><circle cx="67" cy="-103" r="5" fill="#fff"/><path fill="${RED}" d="M52-184L70-232 86-181Q68-174 52-184z"/><path fill="#fff" d="M61-208L76-212 80-200 57-196z"/><circle cx="70" cy="-234" r="7" fill="${GOLD}"/>`;

  function scene() {
    let s = `<defs><linearGradient id="xapg" x2="0" y2="1"><stop stop-color="#7d0c1f"/><stop offset="1" stop-color="#4d0512"/></linearGradient></defs>`;
    for (let i = 0; i < 70; i++) s += `<circle cx="${(rnd(i, 51) * 1600).toFixed(0)}" cy="${(rnd(i, 52) * 420).toFixed(0)}" r="${(0.8 + rnd(i, 53) * 1.8).toFixed(1)}" fill="#fff" opacity=".7"/>`;
    s += peak(120, 380, 330, 400, "#e88f8f", "#fff") + peak(620, 420, 330, 360, "#ea9a98", "#fff") + peak(960, 360, 340, 420, "#e88f8f", "#fff") + peak(1540, 400, 320, 380, "#ea9a98", "#fff");
    // Huayna Picchu y su cerro vecino
    s += `<path fill="#8f1024" d="M930 790Q985 700 1010 610 1022 560 1046 548 1074 560 1092 640 1120 610 1146 520 1174 380 1204 300 1226 262 1252 296 1276 350 1300 440 1330 560 1386 640 1440 700 1480 790z"/><path fill="#6f0a1a" d="M1226 270L1252 300 1276 350 1300 440 1330 560 1386 640 1440 700 1480 790H1270Q1290 640 1240 520 1262 420 1226 270z"/><path fill="#a8182f" d="M1204 300Q1190 420 1160 500 1150 600 1180 700 1120 660 1092 640 1120 610 1146 520 1174 380 1204 300z"/>`;
    s += at(1200, 790, 1, ruins) + at(340, 586, 0.82, flag) + at(340, 770, 1, church);
    s += `<path fill="url(#xapg)" d="M0 772Q360 742 800 764T1600 758V900H0z"/>`;
    for (let i = 0; i < 4; i++) s += `<path fill="none" stroke="#ff9d9d" stroke-opacity=".28" stroke-width="3" d="M0 ${796 + i * 27}Q400 ${770 + i * 27} 800 ${790 + i * 27}T1600 ${784 + i * 27}"/>`;
    return s + `<g class="xa-sign"><path fill="${CREAM}" d="M572 768h456l22 26H550z"/><path fill="#e6bfb0" d="M550 794h500v10H550z"/>${at(608, 640, 1.08, sign(year(), ["#fff", RED, "#fff", GOLD]))}</g>` + at(470, 868, 0.82, llama) + `<g transform="translate(1120 872) scale(-.88 .88)">${llama}</g>`;
  }

  // ---------------- Colgantes y adornos ----------------
  const ring = (r, n, a, b) => Array.from({ length: n }, (_, i) => `<path fill="${i % 2 ? a : b}" d="M0 0L${(Math.cos((i * 6.2832) / n) * r).toFixed(1)} ${(Math.sin((i * 6.2832) / n) * r).toFixed(1)} ${(Math.cos(((i + 1) * 6.2832) / n) * r).toFixed(1)} ${(Math.sin(((i + 1) * 6.2832) / n) * r).toFixed(1)}z"/>`).join("");
  const escarapela = `<path fill="${RED}" d="M-14 44L-22 86-11 78-4 88 2 48z"/><path fill="#fff" d="M14 44L22 86 11 78 4 88-2 48z"/><g transform="translate(0 32)">${ring(29, 24, RED, "#b80d1e")}${ring(20, 24, "#fff", "#f3dcd8")}<circle r="10.5" fill="${RED}"/></g>`;
  const chullo = `<path fill="${RED}" d="M-27 54Q-30 12 0 8 30 12 27 54L31 82 20 60H-20L-31 82z"/><path fill="#fff" d="M-27 40h54v6h-54zM-25 30l6-7 6 7 6-7 7 7 6-7 6 7 6-7 7 7-1 4H-25z"/><path fill="${GOLD}" d="M-27 50h54v4h-54z"/><circle cy="8" r="7" fill="#fff"/><circle cx="-31" cy="83" r="4" fill="${GOLD}"/><circle cx="31" cy="83" r="4" fill="${GOLD}"/>`;
  const cantuta = `<path fill="#4f8f43" d="M-8 4H8L6 18H-6z"/><path fill="${GOLD}" d="M-7 14H7L10 44H-10z"/><path fill="#ff4b55" d="M-9 26H9L13 56Q24 60 22 72 12 74 7 66 0 80-7 66-12 74-22 72-24 60-13 56z"/><path stroke="${GOLD}" stroke-width="2" stroke-linecap="round" d="M-3 68v14M3 68v12"/>`;
  const BALLOONS = [["#e8162b", "#b80d1e"], ["#ffffff", "#f1d3d0"], ["#ff7b80", "#e2545c"], ["#ffffff", "#f1d3d0"]];
  const H = hat(RED, "#fff", GOLD), toast = `<g class="xa-toast">${at(148, 224, 1, flute(13))}</g><g class="xa-toast xa-toast2">${at(204, 224, 1, flute(-13))}</g>`;

  window.XA_NEWYEAR.looks.peru = {
    hues: ["#ffffff", "#ffd97a", "#ffffff", "#ffb3b0", "#ffffff", "#fff0d0"],
    scene,
    balloons: BALLOONS,
    hang: [escarapela, curl("#fff"), chullo, cantuta, grapes, escarapela, curl("#fff"), pend],
    left: bunch([[52, 96, 1.25, 0], [116, 66, 1.35, 1], [176, 104, 1.15, 2]], BALLOONS) + at(60, 262, 0.95, H) + toast + at(110, 206, 0.8, grapes),
    right: bunch([[66, 104, 1.15, 1], [128, 62, 1.35, 0], [190, 98, 1.25, 1]], BALLOONS) + at(158, 222, 0.98, bottle) + at(48, 262, 0.95, gift(RED, "#fff")) + at(226, 184, 0.84, escarapela),
    plane: { flag: RED, text: "#fff", words: (y) => `¡FELIZ ${y}, PERÚ!`, size: 14, body: "#fff", wing: RED, trim: "#ffc9c5", nose: GOLD },
    parts: { llama, escarapela, chullo, church, peak, ruins, flag },
  };
})();
