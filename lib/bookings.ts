export type Status = "neu" | "bestaetigt" | "abgesagt";

export type Booking = {
  id: string;
  from: string; // YYYY-MM-DD
  to: string; // YYYY-MM-DD
  time: string;
  name: string;
  phone: string;
  email: string;
  note: string;
  status: Status;
  createdAt: number;
  manual?: boolean;
  mailed?: "ok" | "fehler"; // Bestätigungs-Mail an Kunden
};

export const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export const parse = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};

export function daysBetween(from: string, to: string): string[] {
  const out: string[] = [];
  const d = parse(from);
  const end = parse(to);
  while (d <= end && out.length < 400) {
    out.push(iso(d));
    d.setDate(d.getDate() + 1);
  }
  return out;
}

export const dayCount = (from: string, to: string) => daysBetween(from, to).length;

/** Tage, die belegt sind (neue Anfragen + bestätigte) */
export function blockedDays(list: Booking[], exceptId?: string): string[] {
  const set = new Set<string>();
  for (const b of list) {
    if (b.status === "abgesagt" || b.id === exceptId) continue;
    daysBetween(b.from, b.to).forEach((d) => set.add(d));
  }
  return [...set].sort();
}

const WD = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
const MO = ["Jän", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"];

export function fmtDay(s: string) {
  const d = parse(s);
  return `${WD[d.getDay()]}. ${d.getDate()}. ${MO[d.getMonth()]}`;
}

export function fmtRange(from: string, to: string) {
  return from === to ? fmtDay(from) : `${fmtDay(from)} – ${fmtDay(to)}`;
}

export function waLink(phone: string, text: string) {
  let p = phone.replace(/[^\d+]/g, "");
  if (p.startsWith("+")) p = p.slice(1);
  else if (p.startsWith("00")) p = p.slice(2);
  else if (p.startsWith("0")) p = "43" + p.slice(1);
  return `https://wa.me/${p}?text=${encodeURIComponent(text)}`;
}
