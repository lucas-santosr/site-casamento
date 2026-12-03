import { Link } from "react-router-dom";
import { wedding as w } from "../config/wedding";
import { Ornament, Photo, Reveal, Section, Wave } from "../components/ui";
import Countdown from "../components/Countdown";
import Calendar from "../components/Calendar";
import { downloadIcs, googleCalendarUrl, weddingDate } from "../lib/calendar";

const dataCurta = weddingDate.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "America/Sao_Paulo" }).replace(/\//g, " · ");
const _dl = weddingDate.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "America/Sao_Paulo" });
const dataLonga = _dl.charAt(0).toUpperCase() + _dl.slice(1);

function Place({ p }: { p: typeof w.cerimonia }) {
  return (
    <div className="card stack">
      <p className="eyebrow">{p.titulo}</p>
      <div className="time">{p.horario}</div>
      <h3>{p.local}</h3>
      <p style={{ color: "var(--muted)" }}>{p.endereco}</p>
      <div className="btn-row" style={{ marginTop: 18 }}>
        <a className="btn" href={p.mapsUrl} target="_blank" rel="noreferrer">Google Maps</a>
        <a className="btn ghost" href={p.wazeUrl} target="_blank" rel="noreferrer">Waze</a>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <header className="hero">
        <Photo className="bg" src={w.fotos.capa} alt="Foto do casal" />
        <div className="content">
          <p className="eyebrow" style={{ color: "#fff", opacity: .85 }}>Vamos nos casar</p>
          <h1 className="names" style={{ marginTop: 14 }}>
            {w.noivo}<span className="amp">&</span>{w.noiva}
          </h1>
          <p className="date">{dataCurta}</p>
        </div>
        <span className="scroll">ROLE ↓</span>
      </header>

      {/* CONVITE */}
      <Section>
        <Reveal className="stack">
          <p className="eyebrow">Queridos familiares e amigos</p>
          <h2 className="h-section">Você é nosso convidado</h2>
          <Ornament />
          <p className="lead">{w.convite}</p>
          <p className="serif" style={{ fontSize: "1.3rem", marginTop: 24 }}>{dataLonga}</p>
          <div style={{ marginTop: 26 }}><Countdown /></div>
          <div className="btn-row" style={{ marginTop: 30 }}>
            <Link className="btn" to="/confirmar">Confirmar presença</Link>
          </div>
        </Reveal>
      </Section>

      {/* HISTÓRIA */}
      <Wave color="var(--bg-alt)" />
      <Section id="historia" tone="alt" narrow={false}>
        <Reveal className="stack">
          <p className="eyebrow">Como tudo aconteceu</p>
          <h2 className="h-section">Nossa história</h2>
          <Ornament />
        </Reveal>
        <div className="story">
          {w.historia.map((h, i) => (
            <Reveal key={i} className="story-item">
              <div className="ph"><Photo src={w.fotos.historia[i] ?? ""} alt={h.titulo} /></div>
              <span className="year">{h.ano}</span>
              <h3>{h.titulo}</h3>
              <p>{h.texto}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* CERIMÔNIA E RECEPÇÃO */}
      <Wave color="var(--dark)" flip={false} />
      <Section id="cerimonia" tone="dark" narrow={false}>
        <Reveal className="stack">
          <p className="eyebrow">Onde celebraremos</p>
          <h2 className="h-section">Cerimônia & Recepção</h2>
          <Ornament />
        </Reveal>
        <div className="photo-band" style={{ marginTop: 30 }}><Photo src={w.fotos.local} alt="Local do casamento" /></div>
        <div className="places">
          <Reveal><Place p={w.cerimonia} /></Reveal>
          <Reveal><Place p={w.recepcao} /></Reveal>
        </div>
      </Section>

      {/* PROGRAMAÇÃO */}
      <Section id="programacao" tone="dark">
        <Reveal className="stack">
          <p className="eyebrow">Programação do dia</p>
          <h2 className="h-section">Timing</h2>
          <ul className="timeline">
            {w.programacao.map((p) => (
              <li key={p.hora}><span className="t">{p.hora}</span><div><h4>{p.titulo}</h4><p>{p.texto}</p></div></li>
            ))}
          </ul>
        </Reveal>
      </Section>
      <Wave color="var(--dark)" flip />

      {/* CALENDÁRIO */}
      <Section id="data">
        <Reveal className="split">
          <div className="stack">
            <p className="eyebrow">Save the date</p>
            <h2 className="h-section">Reserve a data</h2>
            <Ornament />
            <p className="lead">{dataLonga}</p>
            <div className="btn-row" style={{ marginTop: 20 }}>
              <a className="btn" href={googleCalendarUrl()} target="_blank" rel="noreferrer">Google Agenda</a>
              <button className="btn ghost" onClick={downloadIcs}>iPhone / Outlook</button>
            </div>
          </div>
          <div style={{ marginTop: 30 }}><Calendar /></div>
        </Reveal>
      </Section>

      {/* DRESS CODE */}
      <Wave color="var(--bg-alt)" />
      <Section id="dresscode" tone="alt">
        <Reveal className="stack">
          <p className="eyebrow">Dress code</p>
          <h2 className="h-section">{w.dressCode.titulo}</h2>
          <Ornament />
          <p>{w.dressCode.texto}</p>
          <div className="swatches" style={{ marginTop: 20 }}>
            {w.dressCode.cores.map((c) => <i key={c} style={{ background: c }} title={c} />)}
          </div>
        </Reveal>
      </Section>
      <Wave color="var(--bg-alt)" flip />

      {/* CTA PRESENTES */}
      <Section>
        <Reveal className="stack">
          <p className="eyebrow">Lista de presentes</p>
          <h2 className="h-section">Com carinho</h2>
          <Ornament />
          <p>Sua presença é o nosso maior presente. Se quiser nos presentear, preparamos uma lista com opções via Pix ou cartão.</p>
          <div className="btn-row" style={{ marginTop: 20 }}>
            <Link className="btn" to="/presentes">Ver presentes</Link>
            <Link className="btn ghost" to="/informacoes">Informações</Link>
          </div>
        </Reveal>
      </Section>

      <Footer />
    </>
  );
}

export function Footer() {
  return (
    <>
      <Wave color="var(--dark)" />
      <footer className="footer dark">
        <p className="script">Esperamos por você!</p>
        <p className="eyebrow" style={{ marginTop: 12 }}>{w.noivo} & {w.noiva} · {w.hashtag}</p>
      </footer>
    </>
  );
}
