import { NextResponse } from "next/server";
import { allBookings, newId, saveBooking } from "@/lib/store";
import { blockedDays, daysBetween, fmtRange, iso, type Booking } from "@/lib/bookings";
import { sendMail } from "@/lib/mail";
import { site } from "@/site.config";

export const dynamic = "force-dynamic";

// Öffentlich: nur belegte Tage, keine persönlichen Daten
export async function GET() {
  const list = await allBookings();
  return NextResponse.json({ blocked: blockedDays(list) });
}

const DATE = /^\d{4}-\d{2}-\d{2}$/;

export async function POST(req: Request) {
  let body: Record<string, string>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Ungültige Anfrage." }, { status: 400 });
  }
  if (body.website) return NextResponse.json({ ok: true }); // Spam-Falle

  const s = (k: string, max = 200) => String(body[k] ?? "").trim().slice(0, max);
  const from = s("from"), to = s("to"), name = s("name", 80), phone = s("phone", 40);
  const email = s("email", 120), note = s("note", 800), time = s("time", 10);

  if (!DATE.test(from) || !DATE.test(to) || to < from)
    return NextResponse.json({ error: "Bitte wähle gültige Tage aus." }, { status: 400 });
  if (from < iso(new Date()))
    return NextResponse.json({ error: "Der Termin liegt in der Vergangenheit." }, { status: 400 });
  if (daysBetween(from, to).length > 60)
    return NextResponse.json({ error: "Maximal 60 Tage am Stück – bitte ruf uns an." }, { status: 400 });
  if (name.length < 2 || phone.replace(/\D/g, "").length < 6)
    return NextResponse.json({ error: "Bitte Name und Telefonnummer angeben." }, { status: 400 });
  if (!/^\S+@\S+\.\S+$/.test(email))
    return NextResponse.json({ error: "Bitte eine gültige E-Mail-Adresse angeben – dorthin schicken wir die Bestätigung." }, { status: 400 });

  const list = await allBookings();
  const blocked = new Set(blockedDays(list));
  if (daysBetween(from, to).some((d) => blocked.has(d)))
    return NextResponse.json(
      { error: "Leider ist an einem dieser Tage der Bus schon vergeben. Bitte andere Tage wählen." },
      { status: 409 }
    );

  const b: Booking = {
    id: newId(), from, to, time, name, phone, email, note,
    status: "neu", createdAt: Date.now(),
  };
  await saveBooking(b);

  const notify = process.env.NOTIFY_EMAIL;
  if (notify)
    await sendMail(
      notify,
      `Neue Anfrage: ${fmtRange(from, to)} – ${name}`,
      `Neue Reservierungsanfrage\n\nTermin: ${fmtRange(from, to)}${time ? `, Übergabe ${time}` : ""}\nName: ${name}\nTelefon: ${phone}\nE-Mail: ${email || "-"}\nNachricht: ${note || "-"}\n\nJetzt bestätigen oder absagen: ${new URL("/admin", req.url).toString()}\n\n– ${site.name}`
    );

  return NextResponse.json({ ok: true });
}
