import { weddingDate } from "../lib/calendar";
import { Heart } from "./ui";

/** Faixa da semana com coração no dia (ref. 2). */
export default function Calendar() {
  const [y, m, d] = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" })
    .format(weddingDate).split("-").map(Number);
  const date = new Date(y, m - 1, d);
  const monday = new Date(date);
  monday.setDate(d - ((date.getDay() + 6) % 7));
  const days = Array.from({ length: 7 }, (_, i) => new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i));
  const mes = date.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });

  return (
    <div className="week" aria-label={`Semana do casamento, ${mes}`}>
      <p className="week-month">{mes}</p>
      <div className="week-days" data-anim="stagger">
        {days.map((x) => {
          const on = x.getDate() === d && x.getMonth() === m - 1;
          return (
            <div key={x.toISOString()} className={`wd ${on ? "on" : ""}`}>
              <span className="dow">{x.toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", "")}</span>
              <span className="n">{on ? <><Heart size={46} /><b>{x.getDate()}</b></> : x.getDate()}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
