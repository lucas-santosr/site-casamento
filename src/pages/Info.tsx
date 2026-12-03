import { wedding as w } from "../config/wedding";
import { Ornament, Reveal, Section, Wave } from "../components/ui";
import { Footer } from "./Home";

export default function Info() {
  const i = w.informacoes;
  return (
    <>
      <div className="page-head container narrow stack">
        <p className="eyebrow">Para você</p>
        <h1 className="h-section">Informações</h1>
        <Ornament />
      </div>

      <Section>
        <Reveal className="stack">
          <h2 className="serif" style={{ fontSize: "1.8rem", fontWeight: 500 }}>Hospedagem</h2>
          {i.hospedagem.map((h) => (
            <div key={h.nome} className="card stack">
              <h3>{h.nome}</h3><p style={{ color: "var(--muted)" }}>{h.detalhe}</p>
              {h.url !== "#" && <a className="btn ghost" href={h.url} target="_blank" rel="noreferrer">Reservar</a>}
            </div>
          ))}
          <h2 className="serif" style={{ fontSize: "1.8rem", fontWeight: 500, marginTop: 40 }}>Transporte</h2>
          <p>{i.transporte}</p>
        </Reveal>
      </Section>

      <Wave color="var(--bg-alt)" />
      <Section tone="alt">
        <Reveal className="stack">
          <h2 className="h-section">Dúvidas</h2>
          <div style={{ textAlign: "left", marginTop: 20 }}>
            {i.faq.map((f) => (
              <details key={f.p} style={{ borderBottom: "1px solid var(--line)", padding: "16px 0" }}>
                <summary className="serif" style={{ fontSize: "1.2rem", cursor: "pointer" }}>{f.p}</summary>
                <p style={{ marginTop: 10, color: "var(--muted)" }}>{f.r}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </Section>
      <Wave color="var(--bg-alt)" flip />

      <Section>
        <Reveal className="stack">
          <p className="eyebrow">Com carinho para você</p>
          <h2 className="h-section">Fale com a gente</h2>
          <p>Para dúvidas sobre o evento, fale com {i.contato.nome}.</p>
          <a className="btn" href={`https://wa.me/${i.contato.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a>
        </Reveal>
      </Section>
      <Footer />
    </>
  );
}
