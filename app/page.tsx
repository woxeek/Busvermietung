import BookingForm from "@/components/BookingForm";
import Reveal from "@/components/Reveal";
import Cargo from "@/components/Cargo";
import { site, telHref } from "@/site.config";

const I = {
  box: "M3 8l9-5 9 5v8l-9 5-9-5V8zm0 0l9 5 9-5M12 13v8",
  tool: "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4 2.5-2.5z",
  sofa: "M4 11V8a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5H2v-5zM5 18v2M19 18v2",
  trash: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6",
  cal: "M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6zM4 10h16M8 2v4M16 2v4",
  phone:
    "M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z",
};

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);

const uses = [
  { i: I.box, t: "Umzug", d: "Kartons, Möbel, Waschmaschine – in einer Fahrt." },
  { i: I.tool, t: "Baustelle", d: "Werkzeug und Material sicher transportieren." },
  { i: I.sofa, t: "Möbel holen", d: "Vom Möbelhaus oder Willhaben direkt nach Hause." },
  { i: I.trash, t: "Entrümpeln", d: "Keller leer – ab zum Altstoffsammelzentrum." },
];

const fmt = (mm: number) => (mm / 1000).toFixed(2).replace(".", ",") + " m";

const steps = [
  { t: "Tage wählen", d: "Im Kalender siehst du sofort, wann der Bus frei ist." },
  { t: "Anfrage senden", d: "Name und Telefon reichen. Wir bestätigen dir den Termin persönlich." },
  { t: "Losfahren", d: "Schlüssel abholen, laden, fahren. Fertig." },
];

export default function Home() {
  return (
    <>
      <Reveal />
      <header className="hd">
        <div className="hd-in">
          <a href="#" className="logo">
            Weinviertler<span> Busvermietung</span>
          </a>
          <nav className="nav">
            <a href="#fahrzeug">Fahrzeug</a>
            <a href="#preise">Preise</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a href={telHref} className="hd-tel" aria-label="Anrufen">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden><path d={I.phone} /></svg>
          </a>
          <a href="#reservieren" className="pill dark sm">Reservieren</a>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-txt">
            <p className="eyebrow">Mercedes-Benz Vito Kastenwagen · Mistelbach</p>
            <h1>
              Transporter mieten.
              <br />
              <span>Ohne Umwege.</span>
            </h1>
            <div className="hero-btns">
              <a href="#reservieren" className="pill dark">Jetzt reservieren</a>
              <a href="#preise" className="pill white">Preise ansehen</a>
            </div>
          </div>

          <div className="hero-car">
            <img
              src="/img/vito.webp"
              srcSet="/img/vito-sm.webp 787w, /img/vito.webp 1180w"
              sizes="(max-width: 700px) 100vw, 760px"
              alt="Unser Mercedes-Benz Vito Kastenwagen"
              width={1180}
              height={795}
            />
          </div>

          <dl className="stats">
            <div><dt>Laderaum</dt><dd>{site.cargo.volume}<small> m³</small></dd></div>
            <div><dt>Ladelänge</dt><dd>{(site.cargo.length / 1000).toFixed(1).replace(".", ",")}<small> m</small></dd></div>
            <div><dt>Führerschein</dt><dd>B</dd></div>
            <div><dt>ab / Tag</dt><dd>{site.pricePerDay}<small> €</small></dd></div>
          </dl>
        </section>

        <section id="fahrzeug" className="sec">
          <div className="wrap">
            <div className="split">
              <div className="cargo" data-reveal>
                <Cargo />
              </div>
              <div data-reveal>
                <p className="eyebrow">Laderaum</p>
                <h2>Passt mehr rein, als du denkst.</h2>
                <p className="sub">Hecktüren und seitliche Schiebetür – Waschmaschine, Sofa oder Europalette laden ohne Kampf.</p>
                <dl className="specs">
                  <div><dt>Länge</dt><dd>{fmt(site.cargo.length)}</dd></div>
                  <div><dt>Breite</dt><dd>{fmt(site.cargo.width)}</dd></div>
                  <div><dt>Zwischen Radkästen</dt><dd>{fmt(site.cargo.betweenArches)}</dd></div>
                  <div><dt>Höhe</dt><dd>{fmt(site.cargo.height)}</dd></div>
                  <div><dt>Volumen</dt><dd>{site.cargo.volume} m³</dd></div>
                  {site.specs.map((x) => (
                    <div key={x.k}><dt>{x.k}</dt><dd>{x.v}</dd></div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="uses">
              {uses.map((u, i) => (
                <div key={u.t} className="use" data-reveal style={{ transitionDelay: `${i * 60}ms` }}>
                  <span className="use-i"><Icon d={u.i} /></span>
                  <h3>{u.t}</h3>
                  <p>{u.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="preise" className="sec soft">
          <div className="wrap">
            <div className="head" data-reveal>
              <p className="eyebrow">Preise</p>
              <h2>Klar und fair.</h2>
            </div>
            <div className="prices">
              {site.prices.map((p, i) => (
                <div key={p.label} className={`price ${p.highlight ? "hl" : ""}`} data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
                  <div className="price-top">
                    <span>{p.label}</span>
                    {p.highlight && <em>Beliebt</em>}
                  </div>
                  <b>{p.price} €</b>
                  <small>{p.note}</small>
                  <a href="#reservieren" className={`pill ${p.highlight ? "white" : "light"} full`}>Reservieren</a>
                </div>
              ))}
            </div>
            <ul className="incl" data-reveal>
              <li>{site.includedKm} km pro Tag inklusive</li>
              <li>Kaution {site.deposit} € – sofort zurück</li>
              <li>Voll übernehmen, voll zurück</li>
            </ul>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <div className="head" data-reveal>
              <p className="eyebrow">So geht&apos;s</p>
              <h2>In drei Schritten zum Bus.</h2>
            </div>
            <ol className="steps">
              {steps.map((s, i) => (
                <li key={s.t} data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
                  <span>{i + 1}</span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="reservieren" className="sec soft">
          <div className="wrap">
            <div className="head" data-reveal>
              <p className="eyebrow">Reservieren</p>
              <h2>Wann brauchst du den Bus?</h2>
              <p className="sub">Ganz einfach – online oder per Telefon.</p>
            </div>
            <div className="ways" data-reveal>
              <a href="#buchen" className="way">
                <span className="way-i"><Icon d={I.cal} /></span>
                <div>
                  <b>Online reservieren</b>
                  <span>Tage wählen, Anfrage senden – die Bestätigung kommt per E-Mail.</span>
                </div>
              </a>
              <a href={telHref} className="way">
                <span className="way-i"><Icon d={I.phone} /></span>
                <div>
                  <b>Telefonisch</b>
                  <span>{site.phone} – wir tragen dich direkt ein.</span>
                </div>
              </a>
            </div>
            <div id="buchen" data-reveal>
              <BookingForm />
            </div>
          </div>
        </section>

        <section id="faq" className="sec">
          <div className="wrap narrow">
            <div className="head" data-reveal>
              <p className="eyebrow">FAQ</p>
              <h2>Häufige Fragen</h2>
            </div>
            <div className="faq" data-reveal>
              {site.faq.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="sec pt0">
          <div className="wrap">
            <div className="callout" data-reveal>
              <div>
                <h2>Noch Fragen?</h2>
                <p>Ruf einfach an – wir helfen gerne weiter.</p>
              </div>
              <a href={telHref} className="pill white">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden><path d={I.phone} /></svg>
                {site.phone}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="ft">
        <div className="wrap ft-in">
          <div className="ft-l">
            <b>{site.name}</b>
            <span>{site.address}</span>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
          <div className="ft-r">
            <a href="/impressum">Impressum & Datenschutz</a>
            
          </div>
        </div>
      </footer>
    </>
  );
}
