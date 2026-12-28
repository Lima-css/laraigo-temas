const defaults = { enabled: true, style: "nuevo", aurora: true, sleigh: true, snow: true, frost: true, message: true };
const STYLES = ["nuevo", "peru", "nordico", "papel", "gala", "retro", "dulce", "rosa", "aurora"];
const $ = (id) => document.getElementById(id);

const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
let sky = null, drawn = "";

const n = new Date();
const days = Math.round((Date.UTC(n.getFullYear(), 11, 25) - Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())) / 86400000);
const xmas = days === 0 ? "Feliz Navidad" : days === 1 ? "Hoy es Nochebuena" : days < 0 ? "Felices fiestas" : `Faltan ${days} días para Navidad`;

function show(p) {
  for (const k in defaults) if (k !== "style") $(k).checked = Boolean(p[k]);
  const style = STYLES.includes(p.style) ? p.style : defaults.style;
  document.querySelector(`[name="style"][value="${style}"]`).checked = true;
  document.body.className = style;
  const ny = style === "nuevo" || style === "peru";
  $("count").textContent = ny ? window.XA_NEWYEAR.message() : xmas;
  $("flyer").textContent = ny ? "Avioneta con mensaje" : "Trineo de Santa";
  $("corners").textContent = ny ? "Globos y copas en las esquinas" : "Escarcha en las esquinas";
  $("falling").textContent = ny ? "Confeti" : "Nieve y figuras";
  if (drawn !== style) {
    const ilu = STYLES.indexOf(style) < 6;
    const art = ny ? window.XA_NEWYEAR : style === "dulce" ? window.XA_CANDY : ilu ? window.XA_SCENES : window.XA_SKY;
    sky?.destroy();
    sky = art.mount($("sky"), "scene", still, ilu ? style : style === "rosa");
    drawn = style;
  }
  $("fx").disabled = !p.enabled;
}
chrome.storage.sync.get(defaults, show);

document.addEventListener("change", async (e) => {
  const key = e.target.name === "style" ? "style" : e.target.id;
  if (!(key in defaults)) return;
  const value = key === "style" ? e.target.value : e.target.checked;
  try {
    await chrome.storage.sync.set({ [key]: value });
    $("status").textContent = "";
  } catch {
    $("status").textContent = "No se pudo guardar el cambio. Inténtalo de nuevo.";
  }
  show(await chrome.storage.sync.get(defaults));
});
