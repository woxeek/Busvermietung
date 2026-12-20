"use client";
import { useMemo, useState, useTransition } from "react";
import Calendar from "@/components/Calendar";
import { daysBetween, dayCount, fmtDay, fmtRange, iso, waLink, type Booking, type Status } from "@/lib/bookings";
import { addManual, logoutAction, removeBooking, setStatus } from "./actions";
import { site } from "@/site.config";

type Tab = "neu" | "fix" | "kal" | "alt";

export default function AdminBoard({ bookings }: { bookings: Booking[] }) {
  const today = iso(new Date());
  const neu = bookings.filter((b) => b.status === "neu" && b.to >= today);
  const fix = bookings.filter((b) => b.status === "bestaetigt" && b.to >= today);
  const alt = bookings
    .filter((b) => b.status === "abgesagt" || b.to < today)
    .sort((a, b) => b.from.localeCompare(a.from));

  const [tab, setTab] = useState<Tab>(neu.length ? "neu" : "fix");
  const [adding, setAdding] = useState(false);

  const marks = useMemo(() => {
    const m: Record<string, "neu" | "bestaetigt"> = {};
    for (const b of bookings) {
      if (b.status === "abgesagt") continue;
      daysBetween(b.from, b.to).forEach((d) => {
        if (m[d] !== "bestaetigt") m[d] = b.status as "neu" | "bestaetigt";
      });
    }
    return m;
  }, [bookings]);

  const list = tab === "neu" ? neu : tab === "fix" ? fix : alt;

  return (
    <main className="adm">
      <header className="adm-top">
        <div className="adm-top-in">
          <b>Reservierungen</b>
          <form action={logoutAction}>
            <button className="link">Abmelden</button>
          </form>
        </div>
        <div className="tabs">
          <button className={tab === "neu" ? "on" : ""} onClick={() => setTab("neu")}>
            Neu {neu.length > 0 && <span className="dot">{neu.length}</span>}
          </button>
          <button className={tab === "fix" ? "on" : ""} onClick={() => setTab("fix")}>
            Fix
          </button>
          <button className={tab === "kal" ? "on" : ""} onClick={() => setTab("kal")}>
            Kalender
          </button>
          <button className={tab === "alt" ? "on" : ""} onClick={() => setTab("alt")}>
            Archiv
          </button>
        </div>
      </header>

      <div className="adm-body">
        {tab === "kal" ? (
          <div className="adm-cal">
            <Calendar blocked={[]} readOnly marks={marks} />
            <div className="legend">
              <span><i className="lg-fix" /> bestätigt</span>
              <span><i className="lg-new" /> neue Anfrage</span>
            </div>
          </div>
        ) : list.length === 0 ? (
          <div className="empty">
            {tab === "neu" ? "Keine neuen Anfragen 👍" : tab === "fix" ? "Noch keine bestätigten Termine." : "Archiv ist leer."}
          </div>
        ) : (
          list.map((b) => <Card key={b.id} b={b} archived={tab === "alt"} />)
        )}

        {tab !== "alt" &&
          (adding ? (
            <AddForm onDone={() => { setAdding(false); setTab("fix"); }} />
          ) : (
            <button className="btn ghost full add" onClick={() => setAdding(true)}>
              + Termin selbst eintragen (z. B. Telefon)
            </button>
          ))}
      </div>
    </main>
  );
}

function Card({ b, archived }: { b: Booking; archived: boolean }) {
  const [pending, start] = useTransition();
  const [open, setOpen] = useState(false);
  const days = dayCount(b.from, b.to);

  const act = (s: Status, q?: string) => {
    if (q && !confirm(q)) return;
    start(() => setStatus(b.id, s));
  };

  const waText =
    b.status === "bestaetigt"
      ? `Hallo ${b.name}, dein Bus ist für ${fmtRange(b.from, b.to)} bestätigt ✅${b.time ? ` Abholung um ${b.time} Uhr.` : ""} Adresse: ${site.address}. Bitte Führerschein, Ausweis und ${site.deposit} € Kaution mitbringen. LG ${site.name}`
      : `Hallo ${b.name}, danke für deine Anfrage für ${fmtRange(b.from, b.to)}!`;

  const status =
    b.status === "neu" ? <span className="tag t-neu">Neu</span>
    : b.status === "bestaetigt" ? <span className="tag t-ok">Bestätigt</span>
    : <span className="tag t-no">Abgesagt</span>;

  return (
    <article className={`card ${pending ? "busy" : ""}`}>
      <button className="card-main" onClick={() => setOpen(!open)}>
        <div className="card-date">
          <b>{fmtDay(b.from)}</b>
          {b.to !== b.from && <span>bis {fmtDay(b.to)}</span>}
        </div>
        <div className="card-who">
          <b>{b.name}</b>
          <span>
            {days} {days === 1 ? "Tag" : "Tage"}
            {b.time && ` · ab ${b.time}`}
          </span>
        </div>
        {status}
      </button>

      {open && (
        <div className="card-more">
          {b.phone && <p>📞 {b.phone}</p>}
          {b.email && <p>✉️ {b.email}</p>}
          {b.note && <p className="note">„{b.note}“</p>}
          {b.manual && <p className="muted">Selbst eingetragen</p>}
        </div>
      )}

      <div className="card-act">
        {b.status === "neu" && !archived && (
          <>
            <button className="btn ok" onClick={() => act("bestaetigt")} disabled={pending}>✓ Bestätigen</button>
            <button className="btn no" onClick={() => act("abgesagt", `Anfrage von ${b.name} wirklich absagen?`)} disabled={pending}>✕ Absagen</button>
          </>
        )}
        {b.phone && !archived && (
          <div className="card-contact">
            <a href={`tel:${b.phone.replace(/[^\d+]/g, "")}`} className="chip">Anrufen</a>
            <a href={waLink(b.phone, waText)} target="_blank" className="chip wa">WhatsApp</a>
          </div>
        )}
        {b.status === "bestaetigt" && !archived && (
          <button className="link danger" onClick={() => act("abgesagt", `Termin von ${b.name} wirklich stornieren?`)} disabled={pending}>
            Stornieren
          </button>
        )}
        {archived && (
          <button
            className="link danger"
            disabled={pending}
            onClick={() => confirm("Eintrag endgültig löschen?") && start(() => removeBooking(b.id))}
          >
            Löschen
          </button>
        )}
      </div>
    </article>
  );
}

function AddForm({ onDone }: { onDone: () => void }) {
  const [err, setErr] = useState("");
  const [pending, start] = useTransition();
  return (
    <form
      className="addform"
      action={(fd) =>
        start(async () => {
          const e = await addManual(fd);
          if (e) setErr(e);
          else onDone();
        })
      }
    >
      <b>Termin eintragen</b>
      <div className="row2">
        <label>Von<input type="date" name="from" required /></label>
        <label>Bis<input type="date" name="to" /></label>
      </div>
      <label>Name<input name="name" required placeholder="Name" /></label>
      <label>Telefon<input name="phone" type="tel" placeholder="optional" /></label>
      <label>Notiz<input name="note" placeholder="optional" /></label>
      {err && <p className="err">{err}</p>}
      <div className="row2">
        <button type="button" className="btn ghost" onClick={onDone}>Abbrechen</button>
        <button className="btn primary" disabled={pending}>Speichern</button>
      </div>
    </form>
  );
}

