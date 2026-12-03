import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { gifts, type Gift } from "../config/gifts";
import { Ornament } from "../components/ui";
import GiftSheet from "../components/GiftSheet";
import { brl } from "../lib/calendar";
import { Footer } from "./Home";

const cats = ["Todos", ...Array.from(new Set(gifts.map((g) => g.categoria)))];
const LIVRE: Gift = { id: "valor-livre", nome: "Valor livre", descricao: "Escolha quanto quer presentear.", valor: 100, categoria: "Divertidos" };
const icon = (
  <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M3 9h18v4H3zM5 13h14v8H5zM12 9v12M12 9C10 5 6 5 7 8c.6 1.5 5 1 5 1zm0 0c2-4 6-4 5-1-.6 1.5-5 1-5 1z" /></svg>
);

export default function Gifts() {
  const [cat, setCat] = useState("Todos");
  const [sort, setSort] = useState<"asc" | "desc">("asc");
  const [open, setOpen] = useState<Gift | null>(null);
  const [params] = useSearchParams();
  const status = params.get("status");

  const list = useMemo(
    () => gifts.filter((g) => cat === "Todos" || g.categoria === cat).sort((a, b) => (sort === "asc" ? a.valor - b.valor : b.valor - a.valor)),
    [cat, sort]
  );

  return (
    <>
      <div className="page-head container narrow stack">
        <p className="eyebrow">Lista de presentes</p>
        <h1 className="h-section">Presentes</h1>
        <Ornament />
        <p>Sua presença já é o nosso maior presente. Se desejar nos presentear, escolha uma opção abaixo. Pelo <b>Pix</b> o valor chega integralmente pra gente; no <b>cartão</b> é possível parcelar.</p>
        {status === "sucesso" && <p className="notice">Pagamento recebido! Muito obrigado pelo carinho. 💛</p>}
        {status === "erro" && <p className="notice">O pagamento não foi concluído. Você pode tentar de novo ou usar o Pix.</p>}
      </div>

      <section className="container" style={{ paddingBottom: 64 }}>
        <div className="filters" role="toolbar" aria-label="Filtrar">
          {cats.map((c) => <button key={c} className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
          <button className="chip" onClick={() => setSort(sort === "asc" ? "desc" : "asc")}>{sort === "asc" ? "Menor valor ↑" : "Maior valor ↓"}</button>
        </div>

        <div className="gifts">
          {[...list, LIVRE].map((g) => (
            <article className="gift" key={g.id}>
              <div className="img" style={g.imagem ? { backgroundImage: `url(${g.imagem})` } : undefined}>{!g.imagem && icon}</div>
              <div className="body">
                <h3>{g.nome}</h3>
                <p>{g.descricao}</p>
                <div className="price">{g.id === "valor-livre" ? "Você escolhe" : brl(g.valor)}</div>
                <button className="btn" onClick={() => setOpen(g)}>Presentear</button>
              </div>
            </article>
          ))}
        </div>
      </section>
      {open && <GiftSheet gift={open} onClose={() => setOpen(null)} />}
      <Footer />
    </>
  );
}
