import BookingForm from "@/components/BookingForm";
import Reveal from "@/components/Reveal";
import { site, telHref } from "@/site.config";

const uses = [
  { t: "Umzug", d: "Kartons, Möbel, Waschmaschine – in einer Fahrt." },
  { t: "Baustelle", d: "Werkzeug, Material, Gerüstteile. Sauber verstaut." },
  { t: "Möbel holen", d: "Vom Möbelhaus oder von Willhaben direkt heim." },
  { t: "Entrümpeln", d: "Keller leer, ab zum Altstoffsammelzentrum." },
];

const ticker = ["Umzug", "Baustelle", "Möbeltransport", "Entrümpelung", "Gartenabfall", "Flohmarkt", "Werkzeug", "Material"];

export default function Home() {
  return (
    <>
      <Reveal />
      <header className="hd">
        <a href="#" className="hd-logo">
          <span className="hd-w">Weinviertler </span>Busvermietung
        </a>
        <span className="hd-meta mono">MI · 2130 Mistelbach</span>
        <a href={telHref} className="hd-tel mono" aria-label="Anrufen">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
            <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
          </svg>
          <span>{site.phone}</span>
        </a>
        <a href="#reservieren" className="hd-btn">Reservieren</a>
      </header>

      <main>
        {/* ── HERO ── */}
        <section className="hero">
          <div className="hero-meta mono">
            <span>[ Nº 01 ]</span>
            <span>Transporter-Verleih</span>
            <span className="hide-s">Weinviertel</span>
            <span>Mo – So</span>
          </div>

          <h1 className="mega">
            <span className="line"><span>Transporter</span></span>
            <span className="line"><span>mieten<i>.</i></span></span>
          </h1>

          <div className="hero-grid">
            <figure className="hero-photo">
              <div className="hero-img">
                <img src="/img/vito.jpg" alt="Weißer Mercedes-Benz Vito Kastenwagen" width={1181} height={749} />
              </div>
              <figcaption className="mono">Mercedes-Benz Vito Kastenwagen · Abb. ähnlich</figcaption>
              <a href="#tarife" className="badge" aria-label={`ab ${site.pricePerDay} Euro pro Tag`}>
                <svg viewBox="0 0 120 120" className="badge-ring" aria-hidden>
                  <defs>
                    <path id="ring" d="M60 60 m-47 0 a47 47 0 1 1 94 0 a47 47 0 1 1 -94 0" />
                  </defs>
                  <text>
                    <textPath href="#ring" textLength="292" lengthAdjust="spacing">PRO TAG · {site.includedKm} KM INKLUSIVE · </textPath>
                  </text>
                </svg>
                <span className="badge-p">
                  <small>ab</small>
                  {site.pricePerDay}€
                </span>
              </a>
            </figure>

            <div className="hero-side">
              <p className="lead">
                Ein Bus, ein Schlüssel, kein Papierkram. Freie Tage online checken, anfragen – wir bestätigen persönlich.
              </p>
              <dl className="facts mono">
                <div><dt>Führerschein</dt><dd>B</dd></div>
                <div><dt>Sitze</dt><dd>2 + Fahrer</dd></div>
                <div><dt>Laderaum</dt><dd>≈ 5,5 m³</dd></div>
              </dl>
              <a href="#reservieren" className="cta">
                <span>Freie Tage ansehen</span>
                <span className="cta-arr">→</span>
              </a>
            </div>
          </div>
        </section>

        <div className="ticker" aria-hidden>
          <div className="ticker-in">
            {[...ticker, ...ticker].map((t, i) => (
              <span key={i}>{t}<b>✕</b></span>
            ))}
          </div>
        </div>

        {/* ── FAHRZEUG ── */}
        <section id="fahrzeug" className="sec">
          <div className="sec-label mono" data-reveal>
            <span>01</span> Das Fahrzeug
          </div>
          <div className="veh">
            <div data-reveal>
              <h2 className="h2">Groß genug für den Umzug. Klein genug für jede Einfahrt.</h2>
              <table className="sheet mono">
                <tbody>
                  <tr><th>Modell</th><td>{site.van}</td></tr>
                  {site.specs.map((s) => (
                    <tr key={s.k}><th>{s.k}</th><td>{s.v}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <figure className="veh-photo" data-reveal>
              <img src="/img/cockpit.jpg" alt="Cockpit des Mercedes-Benz Vito" width={1050} height={649} loading="lazy" />
              <figcaption className="mono">Fährt sich wie ein Auto.</figcaption>
            </figure>
          </div>

          <ol className="uses">
            {uses.map((u, i) => (
              <li key={u.t} data-reveal style={{ transitionDelay: `${i * 60}ms` }}>
                <span className="mono">0{i + 1}</span>
                <h3>{u.t}</h3>
                <p>{u.d}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ── TARIFE ── */}
        <section id="tarife" className="sec sec-ink">
          <div className="sec-label mono" data-reveal>
            <span>02</span> Tarife
          </div>
          <div className="rates">
            {site.prices.map((p, i) => (
              <a href="#reservieren" key={p.label} className="rate" data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
                <span className="rate-l">{p.label}</span>
                <span className="rate-n mono">{p.note}</span>
                <span className="rate-p">{p.price}<small>€</small></span>
              </a>
            ))}
          </div>
          <ul className="small-print mono" data-reveal>
            <li>{site.includedKm} km / Tag inkl. · danach {site.extraKm.toFixed(2).replace(".", ",")} € / km</li>
            <li>Kaution {site.deposit} € · bei Rückgabe sofort zurück</li>
            <li>Voll übernehmen · voll zurückgeben</li>
          </ul>
        </section>

        {/* ── RESERVIERUNG ── */}
        <section id="reservieren" className="sec">
          <div className="sec-label mono" data-reveal>
            <span>03</span> Reservierung
          </div>
          <h2 className="h2 h2-wide" data-reveal>Wann brauchst du den Bus?</h2>
          <div data-reveal>
            <BookingForm />
          </div>
        </section>

        {/* ── FAQ ── */}
        <section id="faq" className="sec sec-line">
          <div className="sec-label mono" data-reveal>
            <span>04</span> Gut zu wissen
          </div>
          <div className="faq" data-reveal>
            {site.faq.map((f, i) => (
              <details key={f.q}>
                <summary>
                  <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                  <span className="q">{f.q}</span>
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="ft">
        <div className="ft-top">
          <div>
            <span className="mono ft-k">Anrufen</span>
            <a href={telHref} className="ft-big">{site.phone}</a>
          </div>
          <div>
            <span className="mono ft-k">Schreiben</span>
            <a href={`mailto:${site.email}`} className="ft-mid">{site.email}</a>
          </div>
          <div>
            <span className="mono ft-k">Abholung</span>
            <span className="ft-mid">{site.address}</span>
          </div>
        </div>
        <div className="ft-word" aria-hidden>Weinviertler</div>
        <div className="ft-bot mono">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span className="ft-credit">
            Fotos:{" "}
            <a href="https://commons.wikimedia.org/wiki/File:2024_Mercedes-Benz_Vito_114_CDI_Lang_in_Arctic_White,_front_right.jpg" target="_blank" rel="noopener">Mr.choppers</a>{" "}
            (<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>),{" "}
            <a href="https://commons.wikimedia.org/wiki/File:Mercedes-Benz_Vito_Kastenwagen_Innen_(447).JPG" target="_blank" rel="noopener">Thomas doerfer</a>{" "}
            (<a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a>), zugeschnitten
          </span>
          <a href="/impressum">Impressum</a>
        </div>
      </footer>
    </>
  );
}
