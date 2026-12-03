import { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";
import type { Gift } from "../config/gifts";
import { VALOR_LIVRE_MIN } from "../config/gifts";
import { wedding as w } from "../config/wedding";
import { buildPixPayload } from "../lib/pix";
import { brl } from "../lib/calendar";
import { saveGift } from "../lib/supabase";

export default function GiftSheet({ gift, onClose }: { gift: Gift; onClose: () => void }) {
  const livre = gift.id === "valor-livre";
  const [tab, setTab] = useState<"pix" | "cartao">("pix");
  const [valor, setValor] = useState(gift.valor);
  const [nome, setNome] = useState("");
  const [msg, setMsg] = useState("");
  const [qr, setQr] = useState("");
  const [copied, setCopied] = useState(false);
  const [step, setStep] = useState<"form" | "pay" | "thanks">("form");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const payload = useMemo(
    () => buildPixPayload({ chave: w.pix.chave, nome: w.pix.nomeRecebedor, cidade: w.pix.cidade, valor, txid: gift.id.replace(/-/g, "").slice(0, 25) }),
    [valor, gift.id]
  );

  useEffect(() => { QRCode.toDataURL(payload, { margin: 1, width: 440, color: { dark: "#3D2A1E" } }).then(setQr); }, [payload]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [onClose]);

  const valid = () => {
    if (nome.trim().length < 3) return setErr("Diga seu nome para sabermos quem nos presenteou 💛"), false;
    if (!(valor >= VALOR_LIVRE_MIN)) return setErr(`Valor mínimo: ${brl(VALOR_LIVRE_MIN)}.`), false;
    setErr("");
    return true;
  };

  async function goPix() {
    if (!valid()) return;
    setStep("pay");
  }

  async function confirmPix() {
    await saveGift({ gift_id: gift.id, gift_nome: gift.nome, valor, metodo: "pix", convidado: nome.trim(), mensagem: msg });
    setStep("thanks");
  }

  async function goCard() {
    if (!valid()) return;
    setLoading(true);
    try {
      const r = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ gift_id: gift.id, gift_nome: gift.nome, valor, convidado: nome.trim(), mensagem: msg }),
      });
      const j = await r.json();
      if (!r.ok || !j.url) throw new Error(j.error || "Falha no checkout");
      window.location.href = j.url;
    } catch (e) {
      setErr("Pagamento com cartão indisponível no momento. Tente o Pix ou fale com a gente.");
      setLoading(false);
    }
  }

  return (
    <div className="overlay" onClick={onClose}>
      <div className="sheet light" role="dialog" aria-modal="true" aria-labelledby="gift-title" onClick={(e) => e.stopPropagation()}>
        <button className="x" onClick={onClose} aria-label="Fechar">×</button>
        <p className="caps" style={{ color: "var(--muted-light)" }}>Presentear</p>
        <h2 id="gift-title" className="serif" style={{ fontSize: "1.7rem", fontWeight: 500, marginTop: 6 }}>{gift.nome}</h2>

        {step === "thanks" ? (
          <div className="stack" style={{ textAlign: "center", padding: "24px 0" }}>
            <p className="script" style={{ fontSize: "2.6rem" }}>Muito obrigado!</p>
            <p>Seu carinho fará parte da nossa nova história, {nome.split(" ")[0]}.</p>
            <button className="btn solid" onClick={onClose}>Fechar</button>
          </div>
        ) : step === "pay" ? (
          <div className="stack" style={{ textAlign: "center", marginTop: 16 }}>
            <p className="serif" style={{ fontSize: "2rem", color: "var(--cafe)" }}>{brl(valor)}</p>
            {qr && <img className="qr" src={qr} alt="QR Code Pix" />}
            <p style={{ fontSize: ".85rem", color: "var(--muted)" }}>No celular? Copie o código e cole em <b>Pix Copia e Cola</b> no app do seu banco.</p>
            <div className="copy">
              <input readOnly value={payload} aria-label="Código Pix" onFocus={(e) => e.target.select()} />
              <button onClick={async () => { await navigator.clipboard.writeText(payload); setCopied(true); setTimeout(() => setCopied(false), 2500); }}>{copied ? "Copiado ✓" : "Copiar"}</button>
            </div>
            <p style={{ fontSize: ".8rem", color: "var(--muted)" }}>Recebedor: {w.pix.nomeRecebedor}</p>
            <button className="btn solid block" onClick={confirmPix}>Já fiz o Pix</button>
            <button className="btn block" onClick={() => setStep("form")}>Voltar</button>
          </div>
        ) : (
          <>
            <div className="tabs" role="tablist">
              <button role="tab" aria-selected={tab === "pix"} onClick={() => setTab("pix")}>Pix · sem taxa</button>
              <button role="tab" aria-selected={tab === "cartao"} onClick={() => setTab("cartao")}>Cartão</button>
            </div>
            <div className="form">
              {livre ? (
                <div className="field"><label htmlFor="v">Valor (R$)</label>
                  <input id="v" className="input" type="number" inputMode="decimal" min={VALOR_LIVRE_MIN} step="10" value={valor || ""} onChange={(e) => setValor(Number(e.target.value))} />
                </div>
              ) : (
                <p className="serif" style={{ fontSize: "2rem", color: "var(--cafe)", textAlign: "center" }}>{brl(valor)}</p>
              )}
              <div className="field"><label htmlFor="n">Seu nome</label><input id="n" className="input" value={nome} onChange={(e) => setNome(e.target.value)} autoComplete="name" /></div>
              <div className="field"><label htmlFor="m">Mensagem aos noivos (opcional)</label><textarea id="m" className="input" value={msg} onChange={(e) => setMsg(e.target.value)} /></div>
              {err && <p className="error" role="alert">{err}</p>}
              {tab === "pix" ? (
                <button className="btn solid block" onClick={goPix}>Gerar Pix</button>
              ) : (
                <>
                  <button className="btn solid block" onClick={goCard} disabled={loading}>{loading ? "Abrindo pagamento seguro..." : "Pagar com cartão"}</button>
                  <p style={{ fontSize: ".78rem", color: "var(--muted)", textAlign: "center" }}>Você será levado a um ambiente de pagamento seguro. Parcelamento disponível.</p>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
