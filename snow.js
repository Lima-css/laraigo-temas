// Cristales de nieve (dendritas de seis brazos) y escarcha que crece en las esquinas. Código propio.
(() => {
  "use strict";
  const TAU = Math.PI * 2;

  // Tres diseños: cada rama es [posición en el brazo, largo], simétrica a ambos lados
  const DESIGNS = [
    [[0.38, 0.26], [0.62, 0.3], [0.82, 0.16]],
    [[0.3, 0.16], [0.55, 0.4]],
    [[0.45, 0.2], [0.6, 0.2], [0.75, 0.2], [0.9, 0.12]],
  ];

  const HEART = 3, CANE = 4, MINT = 5; // corazones: estilos rosados; bastón y menta: solo Dulce Navidad
  function sweet(x, r, kind) {
    if (kind === CANE) {
      const p = new Path2D("M-3 9V-4a4 4 0 0 1 8 0v2");
      x.scale(r / 10, r / 10);
      x.lineCap = "round";
      x.lineWidth = 5; x.strokeStyle = "#e88aab"; x.stroke(p);
      x.lineWidth = 3.8; x.strokeStyle = "#fff"; x.stroke(p);
      x.lineCap = "butt"; x.setLineDash([2.6, 2.8]); x.strokeStyle = "#e5487f"; x.stroke(p);
      return;
    }
    const q = r * 0.72;
    x.fillStyle = "#fff"; x.beginPath(); x.arc(0, 0, q, 0, TAU); x.fill();
    x.fillStyle = "#e5487f";
    for (let i = 0; i < 5; i++) {
      const a = (i * TAU) / 5;
      x.beginPath(); x.moveTo(0, 0);
      x.quadraticCurveTo(Math.cos(a - 0.5) * q * 0.6, Math.sin(a - 0.5) * q * 0.6, Math.cos(a) * q, Math.sin(a) * q);
      x.arc(0, 0, q, a, a + TAU / 10);
      x.quadraticCurveTo(Math.cos(a + 0.13) * q * 0.6, Math.sin(a + 0.13) * q * 0.6, 0, 0);
      x.fill();
    }
    x.strokeStyle = "#e88aab"; x.lineWidth = 0.8; x.beginPath(); x.arc(0, 0, q, 0, TAU); x.stroke();
  }
  function heart(x, r) {
    x.beginPath();
    x.moveTo(0, r * 0.8);
    x.bezierCurveTo(-r * 1.5, -r * 0.25, -r * 0.65, -r * 1.15, 0, -r * 0.35);
    x.bezierCurveTo(r * 0.65, -r * 1.15, r * 1.5, -r * 0.25, 0, r * 0.8);
    x.fill();
  }

  const SPARK = 6, STAR = 7, BURST = 8, DOT = 9, CONFETTI = 10;
  const PAPER = ["#f7bd17", "#ff5c93", "#25bfd2", "#9a78f5"]; // CONFETTI + 0..3 papel, + 4..7 serpentina, + 8..11 círculo
  function shape(x, r, kind, color) {
    if (kind >= CONFETTI) {
      const form = Math.floor((kind - CONFETTI) / 4);
      x.fillStyle = x.strokeStyle = PAPER[(kind - CONFETTI) % 4];
      if (form === 0) x.fillRect(-r * 0.6, -r * 0.38, r * 1.2, r * 0.76);
      else {
        x.beginPath();
        if (form === 2) { x.arc(0, 0, r * 0.42, 0, TAU); x.fill(); return; }
        x.lineWidth = Math.max(1.2, r / 4.5); x.lineCap = "round";
        for (let i = 0; i <= 24; i++) x.lineTo(Math.sin((i / 24) * TAU * 1.5) * r * 0.32, (i / 12 - 1) * r * 0.85);
        x.stroke();
      }
      return;
    }
    x.fillStyle = x.strokeStyle = color;
    x.beginPath();
    if (kind === DOT) x.arc(0, 0, r * 0.55, 0, TAU);
    else if (kind === BURST) {
      x.lineWidth = Math.max(1, r / 7);
      for (let i = 0; i < 8; i++) {
        const l = r * (i % 2 ? 0.55 : 0.85), a = (i * TAU) / 8;
        x.moveTo(0, 0); x.lineTo(Math.cos(a) * l, Math.sin(a) * l);
      }
      x.stroke();
      x.beginPath();
      for (let i = 0; i < 4; i++) { const a = (i * TAU) / 4, q = r / 6; x.moveTo(Math.cos(a) * r * 0.85 + q, Math.sin(a) * r * 0.85); x.arc(Math.cos(a) * r * 0.85, Math.sin(a) * r * 0.85, q, 0, TAU); }
    } else {
      const n = kind === SPARK ? 4 : 5, inner = kind === SPARK ? 0.2 : 0.42;
      for (let i = 0; i < n * 2; i++) { const a = (i * TAU) / (n * 2) - TAU / 4, l = i % 2 ? r * inner : r; x.lineTo(Math.cos(a) * l, Math.sin(a) * l); }
      x.closePath();
    }
    x.fill();
  }

  // Por estilo: colores [grande, chico] en login y en la app, color de los extras, y qué figuras caen aparte de los cristales
  const LOOK = {
    aurora: { login: ["#ffffff", "#d9ecff"], app: ["#6fa8e6", "#93bdf0"], frost: ["#e6f4ff", "#7fb0e8"], corners: 4, extra: [], p: 0 },
    rosa: { login: ["#ffffff", "#d9ecff"], app: ["#e07fa9", "#ec9fc0"], frost: ["#ffffff", "#e793b5"], corners: 4, extra: [HEART], hue: ["#ff6f9c", "#f0719c"], p: 0.3 },
    dulce: { login: ["#ffffff", "#d9ecff"], app: ["#e07fa9", "#ec9fc0"], frost: ["#ffffff", "#e793b5"], corners: 2, extra: [CANE, MINT], p: 0.4 },
    nordico: { login: ["#fffaf0", "#f3e3cf"], app: ["#c4565f", "#d98f90"], frost: ["#ffffff", "#d9a3a0"], corners: 0, extra: [HEART], hue: ["#fffaf0", "#3f7d64"], p: 0.25 },
    papel: { login: ["#fbf1dc", "#fbf1dc"], app: ["#86b39f", "#a9cbb9"], frost: ["#ffffff", "#a5c6b4"], corners: 0, extra: [DOT, DOT, STAR], hue: ["#f7d58c", "#e2aa48"], p: 1 },
    gala: { login: ["#fbe9b4", "#e6c473"], app: ["#c99a45", "#dcbc74"], frost: ["#ffffff", "#dcc07c"], corners: 0, extra: [SPARK], hue: ["#fbe9b4", "#cfa04a"], p: 0.75 },
    nuevo: { login: ["#ffffff", "#ffe28a"], app: ["#b99be8", "#cdb7e6"], frost: ["#ffffff", "#cdb7e6"], corners: 0, extra: [...Array.from({ length: 12 }, (_, i) => CONFETTI + i), CONFETTI, CONFETTI + 1, CONFETTI + 2, CONFETTI + 3, STAR], hue: ["#ffe28a", "#f2b90f"], p: 1, party: true },
    retro: { login: ["#ffffff", "#ffffff"], app: ["#4ba39b", "#7fc3ba"], frost: ["#ffffff", "#8fccc3"], corners: 0, extra: [BURST, DOT], hue: ["#ffffff", "#ef8a70"], p: 0.8 },
  };

  function crystal(design, r, color) {
    const pad = 3, s = Math.ceil((r + pad) * 2), k = 2;
    const c = document.createElement("canvas");
    c.width = c.height = s * k;
    const x = c.getContext("2d");
    x.scale(k, k);
    x.translate(s / 2, s / 2);
    if (design === HEART) {
      x.fillStyle = color;
      heart(x, r * 0.75);
      return { img: c, size: s };
    }
    if (design >= SPARK) { shape(x, r, design, color); return { img: c, size: s }; }
    if (design > HEART) { sweet(x, r, design); return { img: c, size: s }; }
    x.strokeStyle = color;
    x.lineCap = "round";
    x.lineWidth = Math.max(1, r / 11);
    for (let i = 0; i < 6; i++) {
      x.save();
      x.rotate((i * TAU) / 6);
      x.beginPath();
      x.moveTo(0, 0);
      x.lineTo(0, -r);
      if (r > 5) for (const [p, l] of DESIGNS[design]) {
        x.moveTo(-l * r * 0.87, -p * r - l * r * 0.5);
        x.lineTo(0, -p * r);
        x.lineTo(l * r * 0.87, -p * r - l * r * 0.5);
      }
      x.stroke();
      x.restore();
    }
    return { img: c, size: s };
  }

  // Escarcha: helechos de hielo que nacen en la esquina (0,0) y se ramifican
  function frostSegments(size, seed) {
    let n = seed;
    const rnd = () => { n = (n * 16807) % 2147483647; return n / 2147483647; };
    const out = [];
    function fern(x, y, a, len, depth, born) {
      const steps = Math.max(3, Math.round(len / 7));
      for (let i = 0; i < steps; i++) {
        const nx = x + (Math.cos(a) * len) / steps, ny = y + (Math.sin(a) * len) / steps;
        out.push([x, y, nx, ny, depth, born + i]);
        x = nx; y = ny; a += (rnd() - 0.5) * 0.09;
        if (depth < 3) {
          const l = len * 0.36 * (1 - i / steps) + 3;
          fern(x, y, a + 0.95, l, depth + 1, born + i + 1);
          fern(x, y, a - 0.95, l, depth + 1, born + i + 1);
        }
      }
    }
    for (let i = 0; i < 3; i++) fern(0, 0, 0.16 + i * 0.63, size * (0.62 + rnd() * 0.38), 1, i * 2);
    return out.sort((p, q) => p[5] - q[5]);
  }

  function mount(host, opts) {
    // opts: { login, style, snow, frost, still, bounds() -> {left, top} }
    const canvas = document.createElement("canvas");
    canvas.className = "xa-snow";
    canvas.setAttribute("aria-hidden", "true");
    host.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    if (!ctx) { canvas.remove(); return null; }

    const look = LOOK[opts.style] || LOOK.aurora, side = opts.login ? 0 : 1;
    const colors = opts.login ? look.login : look.app;
    const sizes = [3.5, 7, 11, 15];
    const sprites = sizes.map((r) => {
      const row = {};
      for (const d of [0, 1, 2, ...look.extra]) row[d] = crystal(d, r, d > 2 && look.hue ? look.hue[side] : colors[r > 6 ? 0 : 1]);
      return row;
    });
    const frost = frostSegments(opts.login ? 210 : 130, 4242);
    const frostC = document.createElement("canvas");
    const fctx = frostC.getContext("2d");
    const FS = opts.login ? 230 : 150;
    frostC.width = frostC.height = FS * 2;
    fctx.scale(2, 2);
    fctx.strokeStyle = look.frost[side];
    let grown = 0;

    let w = 0, h = 0, flakes = [], raf = 0, last = 0, prev = 0, dead = false, edge = { left: 0, top: 0 }, edgeAt = -1e9;
    const make = (y) => {
      const q = look.party ? 0.22 + Math.random() * 0.78 : Math.random(), z = q < 0.5 ? 0 : q < 0.8 ? 1 : q < 0.95 || !opts.login ? 2 : 3;
      return { z, d: (z > 0 || look.p === 1) && Math.random() < look.p ? look.extra[Math.floor(Math.random() * look.extra.length)] : Math.floor(Math.random() * 3), x: Math.random() * w, y, v: (12 + z * 9) * (look.party ? 1.7 : 1) * (0.8 + Math.random() * 0.5),
        a: Math.random() * TAU, s: (Math.random() - 0.5) * 0.7, p: Math.random() * TAU };
    };
    function size() {
      const k = Math.min(2, window.devicePixelRatio || 1);
      w = innerWidth; h = innerHeight;
      canvas.width = Math.round(w * k); canvas.height = Math.round(h * k);
      ctx.setTransform(k, 0, 0, k, 0, 0);
      const n = look.party ? Math.min(320, Math.round((w * h) / (opts.login ? 4200 : 6500))) : Math.min(170, Math.round((w * h) / (opts.login ? 9000 : 11500)));
      flakes = opts.snow ? Array.from({ length: n }, () => make(Math.random() * h)) : [];
    }
    function growFrost(all) {
      const max = frost[frost.length - 1][5];
      const until = all ? frost.length : Math.min(frost.length, grown + Math.ceil(frost.length / (max * 3)));
      for (; grown < until; grown++) {
        const [x0, y0, x1, y1, d] = frost[grown];
        fctx.globalAlpha = 0.85 - d * 0.18;
        fctx.lineWidth = 1.7 - d * 0.4;
        fctx.beginPath(); fctx.moveTo(x0, y0); fctx.lineTo(x1, y1); fctx.stroke();
      }
    }
    // Cañones de confeti: disparan desde las esquinas de abajo y el papel cae despacio
    let pops = [], popAt = 0;
    function pop(t) {
      const count = opts.login ? 70 : 38, power = h * (opts.login ? 2.3 : 1.7);
      for (const dir of [1, -1]) for (let i = 0; i < count; i++) {
        const a = 0.85 + Math.random() * 0.6, v = power * (0.35 + Math.random() * 0.65);
        pops.push({ x: dir > 0 ? edge.left + 20 : w - 20, y: h - 20, vx: Math.cos(a) * v * dir, vy: -Math.sin(a) * v, d: CONFETTI + Math.floor(Math.random() * 12), z: Math.random() < 0.6 ? 1 : 2, a: Math.random() * TAU, s: (Math.random() - 0.5) * 9, p: Math.random() * TAU, born: t });
      }
      popAt = t + (opts.login ? 6 + Math.random() * 4 : 25 + Math.random() * 15);
    }
    function drawPops(t, dt) {
      if (!popAt) popAt = t + 0.8;
      if (t > popAt) pop(t);
      const drag = Math.exp(-2.2 * dt);
      pops = pops.filter((q) => t - q.born < 5 && q.y < h + 30);
      for (const q of pops) {
        q.vx *= drag; q.vy = q.vy * drag + 230 * dt;
        q.x += (q.vx + Math.sin(t * 2 + q.p) * 18) * dt; q.y += q.vy * dt; q.a += q.s * dt * 0.6;
        const sp = sprites[q.z][q.d];
        ctx.globalAlpha = Math.min(1, (5 - (t - q.born)) / 1.5);
        ctx.save();
        ctx.translate(q.x, q.y); ctx.rotate(q.a);
        if (q.d < CONFETTI + 4) ctx.scale(1, Math.cos(t * 6 + q.p));
        ctx.drawImage(sp.img, -sp.size / 2, -sp.size / 2, sp.size, sp.size);
        ctx.restore();
      }
    }
    function corner(x, y, sx, sy) {
      ctx.save(); ctx.translate(x, y); ctx.scale(sx, sy); ctx.drawImage(frostC, 0, 0, FS, FS); ctx.restore();
    }
    function draw(now) {
      const dt = Math.min(0.1, (now - prev) / 1000); prev = now;
      const t = now / 1000;
      ctx.clearRect(0, 0, w, h);
      if (look.party && now - edgeAt > 1000) { edge = opts.bounds(); edgeAt = now; }
      if (opts.frost && (!opts.login || look.corners)) {
        if (now - edgeAt > 1000) { edge = opts.bounds(); edgeAt = now; }
        growFrost(opts.still);
        ctx.globalAlpha = opts.login ? 0.75 : 0.6;
        corner(edge.left, h, 1, -1);
        corner(w, h, -1, -1);
        if (opts.login && look.corners === 4) { corner(0, 0, 1, 1); corner(w, 0, -1, 1); }
      }
      for (const f of flakes) {
        f.y += f.v * dt;
        f.x += Math.sin(t * 0.6 + f.p) * (6 + f.z * 3) * dt;
        f.a += f.s * dt;
        if (f.y > h + 20) Object.assign(f, make(-20));
        const sp = sprites[f.z][f.d];
        ctx.globalAlpha = opts.login ? 0.55 + f.z * 0.14 : 0.75;
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.d === HEART ? Math.sin(f.a) * 0.35 : f.a);
        if (f.d >= CONFETTI && f.d < CONFETTI + 4) ctx.scale(1, Math.cos(t * 2.4 + f.p)); // el papel gira al caer
        ctx.drawImage(sp.img, -sp.size / 2, -sp.size / 2, sp.size, sp.size);
        ctx.restore();
      }
      if (look.party && opts.snow && !opts.still) drawPops(t, dt);
      ctx.globalAlpha = 1;
    }
    function loop(now) {
      if (dead) return;
      raf = requestAnimationFrame(loop);
      if (document.hidden || now - last < 30) return;
      last = now;
      draw(now);
    }
    const onResize = () => { size(); if (opts.still) draw(performance.now()); };
    size();
    window.addEventListener("resize", onResize);
    if (opts.still) draw(performance.now());
    else raf = requestAnimationFrame(loop);
    return { canvas, destroy() { dead = true; cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); canvas.remove(); } };
  }

  window.XA_SNOW = { mount };
})();
