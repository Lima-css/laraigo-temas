const { defaults, STYLES, isNY, load: loadPrefs, countdown } = window.XA_CONFIG;
const $ = (id) => document.getElementById(id);

const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
let sky = null, drawn = "";

function show(p) {
  for (const k of Object.keys(defaults)) if (k !== "style") $(k).checked = Boolean(p[k]);
  const style = p.style;
  document.querySelector(`[name="style"][value="${style}"]`).checked = true;
  document.body.className = style;
  const ny = isNY(style);
  $("count").textContent = ny ? window.XA_NEWYEAR.message() : countdown();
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
loadPrefs(show);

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
  loadPrefs(show);
});
