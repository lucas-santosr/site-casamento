/**
 * Motor de animações: um IntersectionObserver para entradas ([data-anim])
 * e um único loop de rolagem (rAF) para parallax, linha da história e progresso.
 * Respeita prefers-reduced-motion.
 */
const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function initMotion() {
  const root = document.documentElement;
  if (reduce()) { root.classList.add("no-motion"); return () => {}; }
  root.classList.add("motion");

  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      io.unobserve(e.target);
    }),
    { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
  );
  // corações só “acendem” quando a linha dourada chega neles (60% da tela)
  const ioHeart = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      ioHeart.unobserve(e.target);
    }),
    { rootMargin: "0px 0px -40% 0px" }
  );

  const seen = new WeakSet<Element>();
  const scan = () => {
    document.querySelectorAll("[data-anim]").forEach((el) => {
      if (seen.has(el)) return;
      seen.add(el);
      // índice para escalonar filhos
      Array.from(el.children).forEach((c, i) => (c as HTMLElement).style.setProperty("--i", String(Math.min(i, 10))));
      (el.getAttribute("data-anim") === "heart" ? ioHeart : io).observe(el);
    });
  };
  scan();
  const mo = new MutationObserver(scan);
  mo.observe(document.body, { childList: true, subtree: true });

  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = innerHeight, y = scrollY;
    const max = document.body.scrollHeight - vh;
    root.style.setProperty("--scroll", (max > 0 ? y / max : 0).toFixed(4));

    // parallax: data-parallax="0.2" desloca proporcionalmente à distância do centro da tela
    document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
      const r = el.parentElement!.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      const f = parseFloat(el.dataset.parallax!);
      const off = (r.top + r.height / 2 - vh / 2) * f;
      el.style.setProperty("--py", `${off.toFixed(1)}px`);
    });
    // hero: igreja recua e esmaece
    const hero = document.querySelector<HTMLElement>(".hero");
    if (hero) {
      const p = Math.min(1, y / hero.offsetHeight);
      hero.style.setProperty("--hp", p.toFixed(3));
    }
    // linha da história desenha conforme a rolagem (marco em 60% da tela)
    document.querySelectorAll<HTMLElement>(".storyline").forEach((el) => {
      const r = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (vh * 0.6 - r.top) / r.height));
      el.style.setProperty("--line", p.toFixed(4));
    });
    // nav esconde ao descer e reaparece ao subir (depois do hero)
    const nav = document.querySelector(".nav");
    if (nav) {
      if (y < vh * 0.8 || document.querySelector(".menu")) { nav.classList.remove("hide"); lastY = y; }
      else if (y - lastY > 8) { nav.classList.add("hide"); lastY = y; }
      else if (lastY - y > 8) { nav.classList.remove("hide"); lastY = y; }
    }
  };
  let lastY = scrollY;
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  update();

  return () => { io.disconnect(); ioHeart.disconnect(); mo.disconnect(); removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); };
}
