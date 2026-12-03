import { useMemo, useState } from "react";
import { gifts, type Gift } from "../config/gifts";
import { Reveal, Title } from "../components/ui";
import GiftSheet from "../components/GiftSheet";
import { brl } from "../lib/calendar";

const cats = ["Todos", ...Array.from(new Set(gifts.map((g) => g.categoria)))];
const LIVRE: Gift = { id: "valor-livre", nome: "Valor livre", descricao: "Escolha quanto quer presentear.", valor: 100, categoria: "" };
const icon = <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M3 9h18v4H3zM5 13h14v8H5zM12 9v12M12 9C10 5 6 5 7 8c.6 1.5 5 1 5 1zm0 0c2-4 6-4 5-1-.6 1.5-5 1-5 1z" /></svg>;

export default function GiftsSection() {
  const [cat, setCat] = useState("Todos");
  const [sort, setSort] = useState<"asc" | "desc">("asc");
  const [open, setOpen] = useState<Gift | null>(null);
  const status = new URLSearchParams(location.search).get("status");

  const list = useMemo(
    () => gifts.filter((g) => cat === "Todos" || g.categoria === cat).sort((a, b) => (sort === "asc" ? a.valor - b.valor : b.valor - a.valor)),
    [cat, sort]
  );

  return (
    <section id="presentes" className="sec light tex-light">
      <div className="wrap">
        <Reveal className="narrow" >
          <Title>Lista de presentes</Title>
          <p className="sub" style={{ marginTop: 22, marginInline: "auto", maxWidth: 640 }}>
            Sua presença é o nosso maior presente. Se quiser nos presentear, escolha uma opção abaixo: pelo <b>Pix</b> o valor chega integralmente para nós; no <b>cartão</b> é possível parcelar.
          </p>
          {status === "sucesso" && <p className="notice" style={{ marginTop: 20 }}>Pagamento recebido! Muito obrigado pelo carinho.</p>}
          {status === "erro" && <p className="notice" style={{ marginTop: 20 }}>O pagamento não foi concluído. Tente de novo ou use o Pix.</p>}
        </Reveal>
        <div className="filters" role="toolbar" aria-label="Filtrar presentes">
          {cats.map((c) => <button key={c} className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
          <button className="chip" onClick={() => setSort(sort === "asc" ? "desc" : "asc")}>{sort === "asc" ? "Menor valor ↑" : "Maior valor ↓"}</button>
        </div>
        <div className="gifts" data-anim="stagger" key={cat + sort}>
          {[...list, LIVRE].map((g) => (
            <article className="gift" key={g.id}>
              <div className="img" style={g.imagem ? { backgroundImage: `url(${g.imagem})` } : undefined}>{!g.imagem && icon}</div>
              <div className="body">
                <h3>{g.nome}</h3>
                <p>{g.descricao}</p>
                <div className="price">{g.id === "valor-livre" ? "Você escolhe" : brl(g.valor)}</div>
                <button className="btn solid" onClick={() => setOpen(g)}>Presentear</button>
              </div>
            </article>
          ))}
        </div>
      </div>
      {open && <GiftSheet gift={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
