import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { wedding as w } from "../config/wedding";
import { Ornament } from "../components/ui";
import { saveRsvp } from "../lib/supabase";
import { Footer } from "./Home";

const MAX_ACOMP = 4;
const prazo = new Date(w.rsvpAte + "T12:00:00").toLocaleDateString("pt-BR", { day: "numeric", month: "long" });

export default function Rsvp() {
  const [vai, setVai] = useState<boolean | null>(null);
  const [qtd, setQtd] = useState(0);
  const [acomp, setAcomp] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [err, setErr] = useState("");

  const setN = (n: number) => {
    const v = Math.max(0, Math.min(MAX_ACOMP, n));
    setQtd(v);
    setAcomp((a) => Array.from({ length: v }, (_, i) => a[i] ?? ""));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const nome = String(f.get("nome") || "").trim();
    const telefone = String(f.get("telefone") || "").replace(/\D/g, "");
    if (nome.length < 3) return setErr("Informe seu nome completo.");
    if (telefone.length < 10) return setErr("Informe um WhatsApp válido com DDD.");
    if (vai === null) return setErr("Conte pra gente se você vai.");
    if (vai && acomp.some((a) => !a.trim())) return setErr("Preencha o nome de cada acompanhante.");
    setErr("");
    setStatus("sending");
    const data = {
      nome, telefone, email: String(f.get("email") || ""), vai,
      acompanhantes: vai ? acomp.map((a) => a.trim()) : [],
      restricoes: String(f.get("restricoes") || ""), mensagem: String(f.get("mensagem") || ""),
    };
    try {
      const where = await saveRsvp(data);
      if (where === "fallback") {
        // Sem banco configurado: envia pelo WhatsApp do contato
        const txt = `Confirmação de presença\nNome: ${nome}\nVai: ${vai ? "Sim" : "Não"}\nAcompanhantes: ${data.acompanhantes.join(", ") || "-"}\nRestrições: ${data.restricoes || "-"}\nMensagem: ${data.mensagem || "-"}`;
        window.open(`https://wa.me/${w.informacoes.contato.whatsapp}?text=${encodeURIComponent(txt)}`, "_blank");
      }
      setStatus("done");
    } catch {
      setStatus("error");
      setErr("Não conseguimos salvar agora. Tente novamente em instantes.");
    }
  }

  if (status === "done")
    return (
      <>
        <section className="section"><div className="container narrow stack">
          <h1 className="h-section">{vai ? "Até lá!" : "Sentiremos sua falta"}</h1>
          <Ornament />
          <p className="lead">{vai ? "Sua presença está confirmada. Mal podemos esperar para celebrar com você." : "Obrigado por nos avisar. Você estará em nossos corações nesse dia."}</p>
          <div className="btn-row" style={{ marginTop: 24 }}>
            <Link className="btn" to="/presentes">Lista de presentes</Link>
            <Link className="btn ghost" to="/">Voltar ao início</Link>
          </div>
        </div></section>
        <Footer />
      </>
    );

  return (
    <>
      <div className="page-head container narrow stack">
        <p className="eyebrow">RSVP</p>
        <h1 className="h-section">Confirme sua presença</h1>
        <Ornament />
        <p>Pedimos, por gentileza, que confirme até <b>{prazo}</b>.</p>
      </div>
      <section className="container narrow" style={{ paddingBottom: 64 }}>
        <form className="form" onSubmit={onSubmit} noValidate>
          <div className="field"><label htmlFor="nome">Nome completo</label><input id="nome" name="nome" className="input" autoComplete="name" required /></div>
          <div className="field"><label htmlFor="tel">WhatsApp</label><input id="tel" name="telefone" className="input" inputMode="tel" autoComplete="tel" placeholder="(84) 9 9999-9999" required /></div>
          <div className="field"><label htmlFor="email">E-mail (opcional)</label><input id="email" name="email" type="email" className="input" autoComplete="email" /></div>

          <div className="field">
            <span className="label">Você vai?</span>
            <div className="choice">
              <button type="button" aria-pressed={vai === true} onClick={() => setVai(true)}>Sim, estarei lá!</button>
              <button type="button" aria-pressed={vai === false} onClick={() => setVai(false)}>Não poderei ir</button>
            </div>
          </div>

          {vai && (
            <>
              <div className="field">
                <span className="label">Acompanhantes (conforme o convite)</span>
                <div className="stepper">
                  <button type="button" onClick={() => setN(qtd - 1)} aria-label="Remover">−</button>
                  <output>{qtd}</output>
                  <button type="button" onClick={() => setN(qtd + 1)} aria-label="Adicionar">+</button>
                </div>
              </div>
              {acomp.map((a, i) => (
                <div className="field" key={i}>
                  <label htmlFor={`a${i}`}>Nome do acompanhante {i + 1}</label>
                  <input id={`a${i}`} className="input" value={a} onChange={(e) => setAcomp((x) => x.map((v, j) => (j === i ? e.target.value : v)))} />
                </div>
              ))}
              <div className="field"><label htmlFor="restr">Restrição alimentar</label><input id="restr" name="restricoes" className="input" placeholder="Vegetariano, alergias..." /></div>
            </>
          )}

          <div className="field"><label htmlFor="msg">Recado para os noivos</label><textarea id="msg" name="mensagem" className="input" /></div>
          {err && <p className="error" role="alert">{err}</p>}
          <button className="btn block" disabled={status === "sending"}>{status === "sending" ? "Enviando..." : "Enviar confirmação"}</button>
        </form>
      </section>
      <Footer />
    </>
  );
}
