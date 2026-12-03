import { useEffect, useRef, useState, type ReactNode } from "react";

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, set] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (set(true), io.disconnect()), { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${inView ? "in" : ""} ${className}`}>{children}</div>;
}

/** Monograma: usa /img/monograma.png se existir; senão, as iniciais em script. */
export function Monogram({ text, height = 40 }: { text: string; height?: number }) {
  const [img, setImg] = useState(true);
  return img ? (
    <img src="/img/monograma.png" alt={text} style={{ height, width: "auto" }} onError={() => setImg(false)} />
  ) : (
    <span style={{ fontFamily: "var(--f-script)", fontSize: height * 0.8 }}>{text}</span>
  );
}
