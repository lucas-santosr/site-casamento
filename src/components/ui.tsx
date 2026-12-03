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

/** Monograma: /img/monograma.png, com fallback em script. */
export function Monogram({ text, height = 40 }: { text: string; height?: number }) {
  const [img, setImg] = useState(true);
  return img ? (
    <img src="/img/monograma.png" alt={text} style={{ height, width: "auto" }} onError={() => setImg(false)} />
  ) : (
    <span style={{ fontFamily: "var(--f-script)", fontSize: height * 0.8 }}>{text}</span>
  );
}

/** Título editorial: inicial em caligrafia dourada + resto em versal espaçada (ref. 4). */
export function Title({ children, as: Tag = "h2" }: { children: string; as?: "h1" | "h2" }) {
  const words = children.split(" ");
  return (
    <Tag className="title" aria-label={children}>
      {words.map((w, i) => (
        <span key={i} className="title-word" aria-hidden>
          {w.length > 2 ? <><span className="cap">{w[0].toUpperCase()}</span>{w.slice(1)}</> : w}
        </span>
      ))}
    </Tag>
  );
}

export const Heart = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 5 6.4 5c2 0 3.6 1.1 5.6 3.3C14 6.1 15.6 5 17.6 5 21 5 23.1 8.4 21.6 11.8 19.5 16.4 12 21 12 21z" />
  </svg>
);
