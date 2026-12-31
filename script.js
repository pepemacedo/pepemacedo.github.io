const r = document.documentElement,
  bt = [...document.querySelectorAll(".id button")];
const set = (l) => {
  r.dataset.l = l;
  r.lang = l === "en" ? "en" : "pt-BR";
  document.title = l === "en" ? "Pedro Macedo, Junior QA" : "Pedro Macedo, QA Júnior";
  bt.forEach((b) => b.setAttribute("aria-pressed", b.id === l));
};
let s = null;
try {
  s = localStorage.getItem("idioma");
} catch {}
set(s === "en" || s === "pt" ? s : /^pt/i.test(navigator.language) ? "pt" : "en");
bt.forEach((b) =>
  b.addEventListener("click", () => {
    set(b.id);
    try {
      localStorage.setItem("idioma", b.id);
    } catch {}
  }),
);
const links = [...document.querySelectorAll("nav a")],
  io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting)
          links.forEach((a) =>
            a.hash === "#" + e.target.id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"),
          );
      }),
    { rootMargin: "-20% 0px -70%" },
  );
document.querySelectorAll("main section").forEach((x) => io.observe(x));
// brilho que acompanha o ponteiro
if (matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches)
  addEventListener(
    "pointermove",
    (e) => {
      const g = e.target.closest?.(".g");
      if (!g) return;
      const q = g.getBoundingClientRect();
      g.style.setProperty("--x", e.clientX - q.left + "px");
      g.style.setProperty("--y", e.clientY - q.top + "px");
    },
    { passive: true },
  );
// refração nas bordas: só o Chromium aceita filtro SVG em backdrop-filter; nos outros fica o vidro com desfoque
if (
  navigator.userAgentData?.brands.some((b) => b.brand === "Chromium") &&
  !matchMedia("(prefers-reduced-transparency:reduce)").matches
) {
  const D = document.getElementById("lentes");
  const lente = (el, i) => {
    const w = Math.round(el.offsetWidth),
      h = Math.round(el.offsetHeight);
    if (!w || !h) return;
    const m = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><linearGradient id="x"><stop stop-color="#f00"/><stop offset="1" stop-color="#000"/></linearGradient><linearGradient id="y" x2="0" y2="1"><stop stop-color="#00f"/><stop offset="1" stop-color="#000"/></linearGradient><filter id="d"><feGaussianBlur stdDeviation="11"/></filter></defs><rect width="100%" height="100%"/><rect width="100%" height="100%" rx="26" fill="url(#x)"/><rect width="100%" height="100%" rx="26" fill="url(#y)" style="mix-blend-mode:screen"/><rect x="16" y="16" width="${w - 32}" height="${h - 32}" rx="18" fill="#800080" filter="url(#d)"/></svg>`;
    document.getElementById("l" + i)?.remove();
    D.insertAdjacentHTML(
      "beforeend",
      `<filter id="l${i}" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="data:image/svg+xml,${encodeURIComponent(m)}" width="${w}" height="${h}" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="90" xChannelSelector="R" yChannelSelector="B"/></filter>`,
    );
    el.style.backdropFilter = `url(#l${i}) blur(3.5px) saturate(1.7) brightness(1.35)`;
  };
  const vidros = [...document.querySelectorAll(".perfil,.duelo .g,.nums,.pj .g")],
    lens = new ResizeObserver((es) => es.forEach((e) => lente(e.target, vidros.indexOf(e.target))));
  vidros.forEach((v) => lens.observe(v));
}
