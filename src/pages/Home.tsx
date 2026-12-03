import { wedding as w } from "../config/wedding";
import { Reveal } from "../components/ui";
import Countdown from "../components/Countdown";
import Calendar from "../components/Calendar";
import RsvpSection from "./Rsvp";
import GiftsSection from "./Gifts";
import { downloadIcs, googleCalendarUrl } from "../lib/calendar";

const MapBtns = ({ maps, waze }: { maps: string; waze: string }) => (
  <div className="btns">
    <a className="btn solid" href={maps} target="_blank" rel="noreferrer">Google Maps</a>
    <a className="btn" href={waze} target="_blank" rel="noreferrer">Waze</a>
  </div>
);

export default function Home() {
  const [d, m, y] = ["29", "05", "2027"].map((_, i) =>
    new Date(w.dataISO).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit", year: "numeric" }).split("/")[i]);
  const dataPontos = `${d} . ${m} . ${y}`;

  return (
    <>
      {/* HERO */}
      <header id="inicio" className="hero tex-dark">
        <p className="script">Save the Date</p>
        <h1 className="names">{w.noivo}<span className="amp">&</span>{w.noiva}</h1>
        <img className="church" src={w.cerimonia.desenho} alt={`Desenho da ${w.cerimonia.local}`} />
      </header>

      {/* DATA + CONTAGEM */}
      <section className="sec dark tex-dark" style={{ paddingTop: 30 }}>
        <Reveal className="wrap narrow">
          <p className="bigdate">{dataPontos}</p>
          <Countdown />
          <p className="sub" style={{ marginTop: 36 }}>{w.convite}</p>
          <Calendar />
          <div className="btns">
            <a className="btn" href={googleCalendarUrl()} target="_blank" rel="noreferrer">Google Agenda</a>
            <button className="btn" onClick={downloadIcs}>iPhone / Outlook</button>
          </div>
        </Reveal>
      </section>

      {/* NOSSA HISTÓRIA */}
      <section id="casal" className="sec light tex-light">
        <div className="wrap">
          <Reveal>
            <h2 className="title">Nossa história</h2>
            <p className="sub" style={{ marginTop: 22 }}>{w.historiaIntro}</p>
          </Reveal>
          <div className="story">
            {w.historia.map((h) => (
              <Reveal key={h.titulo}><article><h3>{h.titulo}</h3><p>{h.texto}</p></article></Reveal>
            ))}
          </div>
          <div className="gallery">
            {w.galeria.map((src, i) => <img key={src} src={src} alt={`Lucas e Iara, foto ${i + 1}`} loading="lazy" />)}
          </div>
        </div>
      </section>

      {/* CERIMÔNIA */}
      <section id="cerimonia" className="sec dark tex-dark">
        <Reveal className="wrap">
          <h2 className="title">Cerimônia</h2>
          <img className="church-sm" src={w.cerimonia.desenho} alt="" loading="lazy" />
          <p className="place-name">{w.cerimonia.local}</p>
          <p className="addr">{w.cerimonia.endereco[0]}<br />{w.cerimonia.endereco[1]}</p>
          <p className="caps gold">{w.cerimonia.quando}</p>
          <p className="sub" style={{ fontSize: ".98rem" }}>{w.cerimonia.nota}</p>
          <MapBtns maps={w.cerimonia.mapsUrl} waze={w.cerimonia.wazeUrl} />
        </Reveal>
      </section>

      {/* RECEPÇÃO */}
      <section id="recepcao" className="sec light tex-light">
        <Reveal className="wrap">
          <h2 className="title">Recepção</h2>
          <img className="photo-wide" src={w.recepcao.foto} alt="Lucas e Iara brindando" loading="lazy" />
          <p className="place-name">{w.recepcao.local}</p>
          <p className="addr">{w.recepcao.endereco[0]}<br />{w.recepcao.endereco[1]}</p>
          <p className="sub" style={{ fontSize: ".98rem" }}>{w.recepcao.nota}</p>
          <MapBtns maps={w.recepcao.mapsUrl} waze={w.recepcao.wazeUrl} />
        </Reveal>
      </section>

      {/* DRESS CODE */}
      <section id="dresscode" className="sec darker tex-dark">
        <Reveal className="wrap narrow">
          <h2 className="title">Dress code</h2>
          <p className="script" style={{ fontSize: "clamp(2.2rem, 9vw, 3rem)" }}>{w.dressCode.titulo}</p>
          <div className="swatches">{w.dressCode.cores.map((c) => <i key={c} style={{ background: c }} />)}</div>
          {w.dressCode.textos.map((t) => <p key={t} className="sub">{t}</p>)}
        </Reveal>
      </section>

      <GiftsSection />
      <RsvpSection />

      <footer className="footer sec darker tex-dark">
        <div className="wrap">
          <p className="script">Esperamos por você!</p>
          <p className="caps" style={{ color: "var(--muted-dark)" }}>{w.noivo} & {w.noiva} · {dataPontos}</p>
        </div>
      </footer>
    </>
  );
}
