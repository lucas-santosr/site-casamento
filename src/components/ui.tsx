import { useEffect, useRef, useState, type ReactNode } from "react";

/** Divisor ondulado entre seções. `color` = cor da seção de baixo. */
export function Wave({ color, flip }: { color: string; flip?: boolean }) {
  return (
    <svg className="wave" viewBox="0 0 1440 40" preserveAspectRatio="none" style={{ color, transform: flip ? "scaleY(-1)" : undefined, marginBottom: -1, marginTop: flip ? -1 : 0 }} aria-hidden>
      <path d="M0 22 C 120 6, 240 36, 360 22 S 600 4, 720 20 S 960 38, 1080 20 S 1320 6, 1440 22 V40 H0Z" />
    </svg>
  );
}

export const Ornament = () => (
  <div className="ornament" aria-hidden>
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 5 6.4 5c2 0 3.6 1.1 5.6 3.3C14 6.1 15.6 5 17.6 5 21 5 23.1 8.4 21.6 11.8 19.5 16.4 12 21 12 21z"/></svg>
  </div>
);

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, set] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (set(true), io.disconnect()), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${inView ? "in" : ""} ${className}`}>{children}</div>;
}

/** Imagem com fallback elegante enquanto as fotos reais não são adicionadas. */
export function Photo({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [ok, setOk] = useState(true);
  if (!ok)
    return (
      <div className={className} style={{ display: "grid", placeItems: "center", background: "linear-gradient(135deg,var(--bg-alt),var(--accent-soft))", color: "var(--dark)", width: "100%", height: "100%" }}>
        <span className="eyebrow">{alt}</span>
      </div>
    );
  return <img className={className} src={src} alt={alt} loading="lazy" onError={() => setOk(false)} />;
}

export function Section({ id, tone = "light", children, narrow = true }: { id?: string; tone?: "light" | "dark" | "alt"; children: ReactNode; narrow?: boolean }) {
  return (
    <section id={id} className={`section ${tone === "light" ? "" : tone}`}>
      <div className={`container ${narrow ? "narrow" : ""}`}>{children}</div>
    </section>
  );
}
