import { Heart, Reveal } from "./ui";

/** Linha do tempo com caminho sinuoso e corações (ref. 2). */
export default function StoryLine({ items }: { items: { titulo: string; texto: string }[] }) {
  const n = items.length, H = 1000, A = 34, steps = 200;
  // seno que cruza o centro exatamente na altura de cada item (linhas de mesma altura)
  const pts = Array.from({ length: steps + 1 }, (_, i) => {
    const y = (i / steps) * H;
    const x = 50 + A * Math.sin(Math.PI * (y * n / H - 0.5));
    return `${i ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`;
  }).join(" ");
  return (
    <div className="storyline" style={{ gridTemplateRows: `repeat(${n}, 1fr)` }}>
      <svg className="sl-path" viewBox={`0 0 100 ${H}`} preserveAspectRatio="none" aria-hidden>
        <path d={pts} fill="none" stroke="currentColor" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      </svg>
      {items.map((h, i) => (
        <div key={h.titulo} className={`sl-item ${i % 2 ? "right" : "left"}`}>
          <span className="sl-heart" data-anim="heart"><Heart size={18} /></span>
          <Reveal className="sl-text">
            <span className="sl-n">{String(i + 1).padStart(2, "0")}</span>
            <h3>{h.titulo}</h3>
            <p>{h.texto}</p>
          </Reveal>
        </div>
      ))}
    </div>
  );
}
