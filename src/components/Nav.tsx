import { useEffect, useState } from "react";
import { wedding as w } from "../config/wedding";
import { Monogram } from "./ui";

export const SECTIONS = [
  ["inicio", "Home"], ["casal", "Casal"], ["cerimonia", "Cerimônia"], ["recepcao", "Recepção"],
  ["dresscode", "Dress code"], ["presentes", "Presentes"], ["confirmacao", "Confirmação"],
] as const;

export default function Nav() {
  const [top, setTop] = useState(true);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setTop(window.scrollY < 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);
  const mono = `${w.noivo[0]} & ${w.noiva[0]}`;

  return (
    <>
      <nav className={`nav ${top ? "top" : ""}`} aria-label="Navegação">
        <a href="#inicio" className="mono" aria-label="Início"><Monogram text={mono} height={54} /></a>
        <div className="links">{SECTIONS.map(([id, l]) => <a key={id} href={`#${id}`}>{l}</a>)}</div>
        <button className="burger" aria-label="Abrir menu" onClick={() => setOpen(true)}>
          <svg width="26" height="26" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2"><path d="M3 7h18M3 12h18M3 17h18" /></svg>
        </button>
      </nav>
      {open && (
        <div className="menu tex-dark" role="dialog" aria-modal="true">
          <button className="burger close" aria-label="Fechar menu" onClick={() => setOpen(false)}>
            <svg width="26" height="26" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2"><path d="M5 5l14 14M19 5L5 19" /></svg>
          </button>
          <Monogram text={mono} height={110} />
          {SECTIONS.map(([id, l]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{l}</a>)}
        </div>
      )}
    </>
  );
}
