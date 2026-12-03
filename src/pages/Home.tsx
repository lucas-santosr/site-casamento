import { wedding as w } from "../config/wedding";
import { Monogram, Reveal, Title } from "../components/ui";
import Countdown from "../components/Countdown";
import Calendar from "../components/Calendar";
import StoryLine from "../components/StoryLine";
import RsvpSection from "./Rsvp";
import GiftsSection from "./Gifts";
import { downloadIcs, googleCalendarUrl } from "../lib/calendar";

const MapBtns = ({ maps, waze }: { maps: string; waze: string }) => (
  <div className="btns">
    <a className="btn solid" href={maps} target="_blank" rel="noreferrer">Google Maps</a>
    <a className="btn" href={waze} target="_blank" rel="noreferrer">Waze</a>
  </div>
);

const tilts = [-3, 2, -1.5, 2.5, -2];

export default function Home() {
  const [d, m, y] = new Date(w.dataISO).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit", year: "numeric" }).split("/");
  const dataPontos = `${d} . ${m} . ${y}`;
  const mono = `${w.noivo[0]} & ${w.noiva[0]}`;

  return (
    <>
      {/* HERO — protótipo da Iara */}
      <header id="inicio" className="hero tex-dark">
        <div className="hero-text">
          <p className="script">Save the Date</p>
          <h1 className="names">{w.noivo}<span className="amp">&</span>{w.noiva}</h1>
        </div>
        <img className="church" src={w.cerimonia.desenho} alt={`Desenho da ${w.cerimonia.local}`} />
      </header>

      {/* DATA + SEMANA (ref. 2) */}
      <section className="sec dark tex-dark torn" style={{ paddingTop: 30 }}>
        <Reveal className="wrap narrow">
          <p className="bigdate">{dataPontos}</p>
          <p className="sub" style={{ marginTop: 30 }}>{w.convite}</p>
          <Calendar />
          <div className="btns">
            <a className="btn" href={googleCalendarUrl()} target="_blank" rel="noreferrer">Google Agenda</a>
            <button className="btn" onClick={downloadIcs}>iPhone / Outlook</button>
          </div>
        </Reveal>
      </section>

      {/* NOSSA HISTÓRIA — linha sinuosa (ref. 2) + polaroids (ref. 3) */}
      <section id="casal" className="sec light tex-light torn">
        <div className="wrap">
          <Reveal>
            <Title>Nossa história</Title>
            <p className="sub" style={{ marginTop: 22 }}>{w.historiaIntro}</p>
          </Reveal>
          <StoryLine items={w.historia} />
          <div className="polaroids" data-anim="drop">
            {w.galeria.map((g, i) => (
              <figure key={g.src} className="polaroid" style={{ ["--tilt" as string]: `${tilts[i % tilts.length]}deg` }}>
                <img src={g.src} alt={g.legenda || `Lucas e Iara, foto ${i + 1}`} loading="lazy" />
                {g.legenda && <figcaption>{g.legenda}</figcaption>}
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CERIMÔNIA */}
      <section id="cerimonia" className="sec dark tex-dark torn">
        <Reveal className="wrap">
          <Title>Cerimônia</Title>
          <div className="church-sm-wrap" data-anim="fade"><img className="church-sm" src={w.cerimonia.desenho} alt="" loading="lazy" /></div>
          <p className="place-name">{w.cerimonia.local}</p>
          <p className="addr">{w.cerimonia.endereco[0]}<br />{w.cerimonia.endereco[1]}</p>
          <p className="caps gold">{w.cerimonia.quando}</p>
          <p className="sub" style={{ fontSize: ".98rem" }}>{w.cerimonia.nota}</p>
          <MapBtns maps={w.cerimonia.mapsUrl} waze={w.cerimonia.wazeUrl} />
        </Reveal>
      </section>

      {/* RECEPÇÃO — foto com borda rasgada (ref. 4) */}
      <section id="recepcao" className="sec light tex-light torn">
        <Reveal className="wrap">
          <Title>Recepção</Title>
          <div className="photo-wide torn-photo par-frame"><img data-parallax="-0.12" src={w.recepcao.foto} alt="Lucas e Iara brindando" loading="lazy" /></div>
          <p className="place-name">{w.recepcao.local}</p>
          <p className="addr">{w.recepcao.endereco[0]}<br />{w.recepcao.endereco[1]}</p>
          <p className="sub" style={{ fontSize: ".98rem" }}>{w.recepcao.nota}</p>
          <MapBtns maps={w.recepcao.mapsUrl} waze={w.recepcao.wazeUrl} />
        </Reveal>
      </section>

      {/* DRESS CODE */}
      <section id="dresscode" className="sec darker tex-dark">
        <Reveal className="wrap narrow">
          <Title>Dress code</Title>
          <p className="script" style={{ fontSize: "clamp(2.2rem, 9vw, 3rem)" }}>{w.dressCode.titulo}</p>
          <div className="swatches" data-anim="stagger">{w.dressCode.cores.map((c) => <i key={c} style={{ background: c }} />)}</div>
          {w.dressCode.textos.map((t) => <p key={t} className="sub">{t}</p>)}
        </Reveal>
      </section>

      {/* FITA + SELO DE CERA (ref. 3) */}
      <div className="ribbon" aria-hidden data-anim="stamp">
        <div className="seal"><div className="seal-in"><Monogram text={mono} height={52} /></div></div>
      </div>

      <GiftsSection />

      {/* CONTAGEM “NOS VEMOS EM…” (ref. 4) */}
      <section className="sec light tex-light torn" style={{ paddingTop: 20 }}>
        <Reveal className="wrap narrow">
          <p className="script" style={{ fontSize: "clamp(2.4rem, 10vw, 3.4rem)", color: "var(--cafe)" }}>Nos vemos em…</p>
          <Countdown />
        </Reveal>
      </section>

      <RsvpSection />

      {/* ENCERRAMENTO — foto em arco (ref. 3) */}
      <footer className="sec light tex-light closing">
        <Reveal className="wrap narrow">
          <div className="arch" data-anim="arch"><img src={w.fotoFinal} alt="Lucas e Iara" loading="lazy" /></div>
          <p className="script" style={{ fontSize: "clamp(2.8rem, 11vw, 4rem)", color: "var(--cafe)" }}>Esperamos por você!</p>
          <p className="caps" style={{ color: "var(--muted-light)" }}>{w.noivo} & {w.noiva} · {dataPontos}</p>
        </Reveal>
      </footer>
    </>
  );
}
