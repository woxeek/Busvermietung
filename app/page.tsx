import BookingForm from "@/components/BookingForm";
import Reveal from "@/components/Reveal";
import Van from "@/components/Van";
import { site, telHref } from "@/site.config";

const uses = [
  { t: "Umzug", d: "Kartons, Möbel, Waschmaschine – alles in einer Fahrt." },
  { t: "Baustelle & Handwerk", d: "Werkzeug, Material und Gerüstteile sicher transportieren." },
  { t: "Möbel abholen", d: "Das Sofa vom Möbelhaus oder von Willhaben? Kein Problem." },
  { t: "Entrümpelung", d: "Keller oder Dachboden leer – ab zum Altstoffsammelzentrum." },
];

const steps = [
  { t: "Tage wählen", d: "Im Kalender siehst du sofort, wann der Bus frei ist." },
  { t: "Anfrage senden", d: "Name und Telefon reichen. Wir melden uns schnell zur Bestätigung." },
  { t: "Abholen & losfahren", d: "Schlüssel übernehmen, laden, fahren. Fertig." },
];

export default function Home() {
  return (
    <>
      <Reveal />
      <header className="top">
        <div className="wrap top-in">
          <a href="#" className="logo">
            <span className="logo-mark">W</span>
            <span className="logo-txt">
              <span className="lt-a">Weinviertler </span><b>Busvermietung</b>
            </span>
          </a>
          <nav className="nav">
            <a href="#bus">Der Bus</a>
            <a href="#preise">Preise</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className="top-cta">
            <a href={telHref} className="icon-btn" aria-label="Anrufen">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
              </svg>
            </a>
            <a href="#reservieren" className="btn primary sm">Reservieren</a>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="wrap hero-in">
            <div className="hero-txt">
              <span className="pill">📍 Mistelbach · Weinviertel</span>
              <h1>
                Der Transporter für alles, <em>was rein muss.</em>
              </h1>
              <p className="lead">
                {site.van} mit großem Laderaum. Einfach online reservieren, abholen und losfahren.
              </p>
              <div className="hero-cta">
                <a href="#reservieren" className="btn primary">Jetzt freie Tage ansehen</a>
                <span className="from">
                  ab <b>{site.pricePerDay} €</b> / Tag
                </span>
              </div>
            </div>
            <div className="hero-van">
              <Van className="van" />
            </div>
          </div>
          <div className="road" />
        </section>

        <section id="bus" className="sec">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <span className="kicker">Der Bus</span>
              <h2>Viel Platz. Fährt sich wie ein Auto.</h2>
            </div>
            <div className="specs" data-reveal>
              {site.specs.map((s) => (
                <div key={s.k} className="spec">
                  <small>{s.k}</small>
                  <b>{s.v}</b>
                </div>
              ))}
            </div>
            <div className="uses">
              {uses.map((u, i) => (
                <div key={u.t} className="use" data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
                  <span className="use-n">0{i + 1}</span>
                  <h3>{u.t}</h3>
                  <p>{u.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="preise" className="sec alt">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <span className="kicker">Preise</span>
              <h2>Fair und ohne Kleingedrucktes.</h2>
            </div>
            <div className="prices">
              {site.prices.map((p, i) => (
                <div
                  key={p.label}
                  className={`price ${p.highlight ? "hl" : ""}`}
                  data-reveal
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  {p.highlight && <span className="badge">Beliebt</span>}
                  <small>{p.label}</small>
                  <b>{p.price} €</b>
                  <span>{p.note}</span>
                </div>
              ))}
            </div>
            <ul className="incl" data-reveal>
              <li>{site.includedKm} km pro Tag inklusive, danach {site.extraKm.toFixed(2).replace(".", ",")} € / km</li>
              <li>Kaution {site.deposit} € – bei Rückgabe sofort zurück</li>
              <li>Voll getankt übernehmen, voll zurückgeben</li>
            </ul>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <span className="kicker">So einfach geht&apos;s</span>
              <h2>In 3 Schritten zum Bus.</h2>
            </div>
            <div className="steps">
              {steps.map((s, i) => (
                <div key={s.t} className="stepc" data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                  <span>{i + 1}</span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="reservieren" className="sec dark">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <span className="kicker">Reservieren</span>
              <h2>Wann brauchst du den Bus?</h2>
            </div>
            <div data-reveal>
              <BookingForm />
            </div>
          </div>
        </section>

        <section id="faq" className="sec">
          <div className="wrap narrow">
            <div className="sec-head" data-reveal>
              <span className="kicker">FAQ</span>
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

        <section className="sec contact">
          <div className="wrap contact-in" data-reveal>
            <div>
              <h2>Noch Fragen?</h2>
              <p>Ruf einfach an – wir helfen gerne.</p>
            </div>
            <div className="contact-btns">
              <a href={telHref} className="btn primary">{site.phone}</a>
              <a href={`mailto:${site.email}`} className="btn ghost">E-Mail schreiben</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot-in">
          <span>© {new Date().getFullYear()} {site.name} · {site.address}</span>
          <a href="/impressum">Impressum & Datenschutz</a>
        </div>
      </footer>
    </>
  );
}
