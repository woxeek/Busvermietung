import "server-only";
import { fmtRange, type Booking } from "./bookings";
import { site } from "@/site.config";

export const mailEnabled = () => Boolean(process.env.RESEND_API_KEY);

/** Schickt eine E-Mail über Resend. Gibt true zurück, wenn sie verschickt wurde. */
export async function sendMail(to: string, subject: string, text: string, html?: string): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key || !to) return false;
  try {
    const res = await fetch(process.env.RESEND_API_URL || "https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.MAIL_FROM || `${site.name} <onboarding@resend.dev>`,
        to: [to],
        reply_to: process.env.NOTIFY_EMAIL || undefined,
        subject,
        text,
        html,
      }),
    });
    if (!res.ok) console.error("Mail fehlgeschlagen", res.status, await res.text());
    return res.ok;
  } catch (e) {
    console.error("Mail fehlgeschlagen", e);
    return false;
  }
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

function layout(title: string, intro: string, rows: [string, string][], outro: string) {
  const tr = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:10px 0;border-top:1px solid #e5e7eb;color:#6b717b;font-size:14px;width:40%">${esc(k)}</td><td style="padding:10px 0;border-top:1px solid #e5e7eb;font-size:15px;font-weight:600;color:#0b0c0e">${esc(v)}</td></tr>`
    )
    .join("");
  return `<!doctype html><html><body style="margin:0;background:#f4f5f7;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f5f7;padding:32px 12px"><tr><td align="center">
<table width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-radius:20px;padding:32px 28px">
<tr><td style="font-size:14px;font-weight:600;color:#0b0c0e">${esc(site.name)}</td></tr>
<tr><td style="padding-top:24px;font-size:26px;font-weight:700;letter-spacing:-0.5px;color:#0b0c0e">${esc(title)}</td></tr>
<tr><td style="padding:10px 0 20px;font-size:15px;line-height:1.55;color:#3d424b">${intro}</td></tr>
<tr><td><table width="100%" cellpadding="0" cellspacing="0">${tr}</table></td></tr>
<tr><td style="padding-top:20px;font-size:15px;line-height:1.55;color:#3d424b">${outro}</td></tr>
<tr><td style="padding-top:28px"><a href="tel:${site.phone.replace(/[^\d+]/g, "")}" style="display:inline-block;background:#0b0c0e;color:#fff;text-decoration:none;font-weight:600;font-size:15px;padding:12px 22px;border-radius:999px">${esc(site.phone)}</a></td></tr>
</table>
<p style="font-size:12px;color:#9aa0a9;margin-top:16px">${esc(site.name)} · ${esc(site.address)}</p>
</td></tr></table></body></html>`;
}

/** Bestätigung an den Kunden */
export async function sendConfirmation(b: Booking) {
  if (!b.email) return false;
  const termin = fmtRange(b.from, b.to);
  const rows: [string, string][] = [
    ["Termin", termin],
    ...(b.time ? ([["Abholung", `${b.time} Uhr`]] as [string, string][]) : []),
    ["Fahrzeug", site.van],
    ["Abholort", site.address],
  ];
  const mitbringen = `Bitte Führerschein, Ausweis und ${site.deposit} € Kaution (bar) mitbringen.`;
  const text = `Hallo ${b.name},\n\ndeine Reservierung ist bestätigt!\n\n${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${mitbringen}\n\nFragen? Ruf uns an: ${site.phone}\n\nBis bald!\n${site.name}`;
  const html = layout(
    "Deine Reservierung ist bestätigt ✓",
    `Hallo ${esc(b.name)}, der Bus ist für dich reserviert.`,
    rows,
    `${esc(mitbringen)}<br><br>Bis bald!`
  );
  return sendMail(b.email, `Bestätigt: Transporter am ${termin}`, text, html);
}

/** Absage an den Kunden */
export async function sendCancellation(b: Booking) {
  if (!b.email) return false;
  const termin = fmtRange(b.from, b.to);
  const text = `Hallo ${b.name},\n\nleider ist der Bus am ${termin} nicht verfügbar. Ruf uns gerne an, dann finden wir einen anderen Termin: ${site.phone}\n\n${site.name}`;
  const html = layout(
    "Leider nicht verfügbar",
    `Hallo ${esc(b.name)}, leider ist der Bus an diesem Termin nicht verfügbar. Ruf uns gerne an – wir finden bestimmt einen anderen Tag.`,
    [["Termin", termin]],
    ""
  );
  return sendMail(b.email, `Leider nicht verfügbar: ${termin}`, text, html);
}
