import { weddingDate } from "../lib/calendar";

const DOW = ["D", "S", "T", "Q", "Q", "S", "S"];

export default function Calendar() {
  // Usa o fuso de Brasília para não "pular" o dia em outros fusos
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" }).format(weddingDate).split("-").map(Number);
  const [y, m, day] = parts;
  const first = new Date(y, m - 1, 1).getDay();
  const days = new Date(y, m, 0).getDate();
  const _mn = new Date(y, m - 1, 1).toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
  const monthName = _mn.charAt(0).toUpperCase() + _mn.slice(1);
  const cells = [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];

  return (
    <div className="calendar">
      <div className="month">{monthName}</div>
      <div className="grid">
        {DOW.map((d, i) => <div key={i} className="dow">{d}</div>)}
        {cells.map((d, i) =>
          d === day ? (
            <div key={i} className="d on" aria-label={`Dia ${d}: nosso casamento`}>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 5 6.4 5c2 0 3.6 1.1 5.6 3.3C14 6.1 15.6 5 17.6 5 21 5 23.1 8.4 21.6 11.8 19.5 16.4 12 21 12 21z"/></svg>
              <em>{d}</em>
            </div>
          ) : <div key={i} className="d">{d ?? ""}</div>
        )}
      </div>
    </div>
  );
}
