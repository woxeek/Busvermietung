"use client";
import { useMemo, useState } from "react";
import { iso, daysBetween } from "@/lib/bookings";

const MONTHS = ["Jänner", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
const WD = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];

type Range = { from: string; to: string };

export default function Calendar({
  blocked,
  value,
  onChange,
  readOnly,
  marks,
}: {
  blocked: string[];
  value?: Range | null;
  onChange?: (r: Range | null) => void;
  readOnly?: boolean;
  marks?: Record<string, "neu" | "bestaetigt">;
}) {
  const today = iso(new Date());
  const [cursor, setCursor] = useState(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const blockedSet = useMemo(() => new Set(blocked), [blocked]);

  const cells = useMemo(() => {
    const first = new Date(cursor);
    const offset = (first.getDay() + 6) % 7; // Montag zuerst
    const start = new Date(first);
    start.setDate(1 - offset);
    return Array.from({ length: 42 }, (_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      return { key: iso(d), day: d.getDate(), inMonth: d.getMonth() === cursor.getMonth() };
    });
  }, [cursor]);

  const thisMonth = new Date();
  const canPrev =
    readOnly ||
    cursor.getFullYear() > thisMonth.getFullYear() ||
    (cursor.getFullYear() === thisMonth.getFullYear() && cursor.getMonth() > thisMonth.getMonth());

  const move = (n: number) => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + n, 1));

  function pick(k: string) {
    if (readOnly || !onChange) return;
    if (k < today || blockedSet.has(k)) return;
    if (!value || value.from !== value.to || k < value.from) {
      onChange({ from: k, to: k });
      return;
    }
    // zweiter Klick → Ende setzen, wenn dazwischen nichts belegt ist
    const span = daysBetween(value.from, k);
    if (span.some((d) => blockedSet.has(d))) onChange({ from: k, to: k });
    else onChange({ from: value.from, to: k });
  }

  return (
    <div className={`cal ${readOnly ? "cal-ro" : ""}`}>
      <div className="cal-head">
        <button type="button" className="cal-nav" onClick={() => move(-1)} disabled={!canPrev} aria-label="Vorheriger Monat">
          ‹
        </button>
        <strong>
          {MONTHS[cursor.getMonth()]} {cursor.getFullYear()}
        </strong>
        <button type="button" className="cal-nav" onClick={() => move(1)} aria-label="Nächster Monat">
          ›
        </button>
      </div>
      <div className="cal-grid">
        {WD.map((w) => (
          <span key={w} className="cal-wd">{w}</span>
        ))}
        {cells.map((c) => {
          const past = c.key < today;
          const isBlocked = blockedSet.has(c.key);
          const inRange = value && c.key >= value.from && c.key <= value.to;
          const edge = value && (c.key === value.from || c.key === value.to);
          const mark = marks?.[c.key];
          const cls = [
            "cal-day",
            !c.inMonth && "out",
            past && "past",
            isBlocked && !marks && "blocked",
            mark && `m-${mark}`,
            inRange && "in",
            edge && "edge",
            c.key === today && "today",
          ]
            .filter(Boolean)
            .join(" ");
          return (
            <button
              type="button"
              key={c.key}
              className={cls}
              onClick={() => pick(c.key)}
              disabled={!readOnly && (past || isBlocked)}
              tabIndex={readOnly ? -1 : undefined}
              aria-label={c.key}
            >
              {c.day}
            </button>
          );
        })}
      </div>
    </div>
  );
}
