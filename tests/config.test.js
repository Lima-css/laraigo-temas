const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

// Carga config.js en un contexto aislado, como lo haría el navegador.
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "..", "src", "shared", "config.js"), "utf8"), sandbox);
const { defaults, STYLES, normalize, countdown } = sandbox.window.XA_CONFIG;

test("cuenta regresiva en las fechas clave", () => {
  assert.equal(countdown(new Date(2026, 11, 24)), "Hoy es Nochebuena");
  assert.equal(countdown(new Date(2026, 11, 25)), "Feliz Navidad");
  assert.equal(countdown(new Date(2026, 11, 26)), "Felices fiestas");
  assert.equal(countdown(new Date(2026, 11, 1)), "Faltan 24 días para Navidad");
  assert.equal(countdown(new Date(2027, 0, 1)), "Faltan 358 días para Navidad");
});

test("normalize usa los valores por defecto sin preferencias guardadas", () => {
  assert.deepEqual(normalize({}), defaults);
});

test("normalize migra 'aurora' a 'motion' sin perder la preferencia", () => {
  assert.equal(normalize({ aurora: false }).motion, false);
  assert.equal(normalize({ aurora: true }).motion, true);
  assert.equal("aurora" in normalize({ aurora: false }), false);
});

test("'motion' guardado tiene prioridad sobre 'aurora' antiguo", () => {
  assert.equal(normalize({ aurora: false, motion: true }).motion, true);
});

test("un estilo desconocido vuelve al por defecto", () => {
  assert.equal(normalize({ style: "inexistente" }).style, defaults.style);
  for (const s of STYLES) assert.equal(normalize({ style: s }).style, s);
});

test("los interruptores quedan como booleanos", () => {
  const p = normalize({ snow: 0, frost: "", sleigh: undefined });
  assert.equal(p.snow, false);
  assert.equal(p.frost, false);
  assert.equal(p.sleigh, true);
});
