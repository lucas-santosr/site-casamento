import { useEffect, useState } from "react";
import { weddingDate } from "../lib/calendar";

export default function Countdown() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const diff = Math.max(0, weddingDate.getTime() - now);
  if (diff === 0) return <p className="lead">Chegou o grande dia! 💍</p>;
  const parts = [
    [Math.floor(diff / 864e5), "dias"],
    [Math.floor(diff / 36e5) % 24, "horas"],
    [Math.floor(diff / 6e4) % 60, "min"],
    [Math.floor(diff / 1e3) % 60, "seg"],
  ] as const;
  return (
    <div className="countdown" role="timer" aria-label="Contagem regressiva" data-anim="stagger">
      {parts.map(([v, l]) => (
        <div key={l}><b key={v}>{String(v).padStart(2, "0")}</b><span>{l}</span></div>
      ))}
    </div>
  );
}
