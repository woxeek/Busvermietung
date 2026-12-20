"use client";
import { useEffect, useState } from "react";
import Calendar from "./Calendar";
import { dayCount, fmtRange } from "@/lib/bookings";
import { site, telHref } from "@/site.config";

type Range = { from: string; to: string };

export default function BookingForm() {
  const [blocked, setBlocked] = useState<string[]>([]);
  const [range, setRange] = useState<Range | null>(null);
  const [time, setTime] = useState(site.pickupTimes[1]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<(Range & { email: string }) | null>(null);

  const load = () =>
    fetch("/api/bookings", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setBlocked(d.blocked || []))
      .catch(() => {});
  useEffect(() => {
    load();
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!range) {
      setError("Bitte zuerst im Kalender die Tage auswählen.");
      return;
    }
    setBusy(true);
    setError("");
    const f = new FormData(e.currentTarget);
    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...Object.fromEntries(f), from: range.from, to: range.to, time }),
    }).catch(() => null);
    setBusy(false);
    if (!res) return setError("Keine Verbindung. Bitte nochmal versuchen.");
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(data.error || "Etwas ist schiefgelaufen.");
      load();
      return;
    }
    setDone({ ...range, email: String(f.get("email") || "") });
    setRange(null);
    load();
  }

  if (done)
    return (
      <div className="book-done">
        <div className="check">✓</div>
        <h3>Anfrage gesendet!</h3>
        <p>
          Danke! Deine Anfrage für <b>{fmtRange(done.from, done.to)}</b> ist bei uns. Sobald wir den Termin bestätigen,
          bekommst du eine E-Mail an <b>{done.email}</b>.
        </p>
        <button className="pill light" onClick={() => setDone(null)}>
          Weitere Anfrage
        </button>
      </div>
    );

  const days = range ? dayCount(range.from, range.to) : 0;

  return (
    <div className="book">
      <div className="book-cal">
        <p className="step"><span>1</span> Zeitraum wählen</p>
        <Calendar blocked={blocked} value={range} onChange={setRange} />
        <div className="legend">
          <span><i className="lg-free" /> frei</span>
          <span><i className="lg-busy" /> vergeben</span>
          <span><i className="lg-sel" /> deine Auswahl</span>
        </div>
        <p className="hint">Ein Tag: einmal tippen. Mehrere Tage: Start und Ende antippen.</p>
      </div>

      <form className="book-form" onSubmit={submit}>
        <p className="step"><span>2</span> Deine Daten</p>

        <div className={`sel ${range ? "on" : ""}`}>
          {range ? (
            <>
              <div>
                <small>Dein Termin</small>
                <b>{fmtRange(range.from, range.to)}</b>
              </div>
              <div className="sel-r">
                <small>{days} {days === 1 ? "Tag" : "Tage"}</small>
                <b>ca. {days * site.pricePerDay} €</b>
              </div>
            </>
          ) : (
            <span>Noch keine Tage gewählt</span>
          )}
        </div>

        <label>
          Abholung um
          <select value={time} onChange={(e) => setTime(e.target.value)}>
            {site.pickupTimes.map((t) => (
              <option key={t} value={t}>{t} Uhr</option>
            ))}
          </select>
        </label>
        <label>
          Name *
          <input name="name" required minLength={2} autoComplete="name" placeholder="Vor- und Nachname" />
        </label>
        <label>
          Telefon *
          <input name="phone" required type="tel" autoComplete="tel" placeholder="0660 1234567" />
        </label>
        <label>
          E-Mail *
          <input name="email" type="email" required autoComplete="email" placeholder="für die Bestätigung" />
        </label>
        <label>
          Nachricht
          <textarea name="note" rows={2} placeholder="z. B. Umzug, Fragen … (optional)" />
        </label>
        <input name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden />

        {error && <p className="err">{error}</p>}
        <button className="pill dark full lg" disabled={busy}>
          {busy ? "Wird gesendet …" : "Unverbindlich anfragen"}
        </button>
        <p className="fine">
          Fix ist der Termin, sobald du unsere Bestätigungs-E-Mail hast. Lieber anrufen? <a href={telHref} style={{ whiteSpace: "nowrap" }}>{site.phone}</a>
        </p>
      </form>
    </div>
  );
}
