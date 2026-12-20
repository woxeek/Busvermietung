"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { isAdmin, login, logout } from "@/lib/auth";
import { allBookings, deleteBooking, getBooking, newId, saveBooking } from "@/lib/store";
import { blockedDays, daysBetween, fmtRange, type Status } from "@/lib/bookings";
import { sendMail } from "@/lib/mail";
import { site } from "@/site.config";

async function guard() {
  if (!(await isAdmin())) redirect("/admin");
}

export async function loginAction(fd: FormData) {
  const ok = await login(String(fd.get("pw") || ""));
  redirect(ok ? "/admin" : "/admin?falsch=1");
}

export async function logoutAction() {
  await logout();
  redirect("/admin");
}

export async function setStatus(id: string, status: Status) {
  await guard();
  const b = await getBooking(id);
  if (!b) return;
  b.status = status;
  await saveBooking(b);

  if (b.email && (status === "bestaetigt" || status === "abgesagt")) {
    const termin = fmtRange(b.from, b.to);
    await sendMail(
      b.email,
      status === "bestaetigt" ? `Bestätigt: Bus am ${termin}` : `Leider abgesagt: ${termin}`,
      status === "bestaetigt"
        ? `Hallo ${b.name},\n\ndeine Reservierung ist bestätigt!\n\nTermin: ${termin}${b.time ? `, Abholung um ${b.time} Uhr` : ""}\nAdresse: ${site.address}\n\nBitte Führerschein, Ausweis und ${site.deposit} € Kaution mitbringen.\n\nBis bald!\n${site.name}\n${site.phone}`
        : `Hallo ${b.name},\n\nleider ist der Bus am ${termin} nicht verfügbar. Ruf uns gerne an, dann finden wir einen anderen Termin.\n\n${site.name}\n${site.phone}`
    );
  }
  revalidatePath("/admin");
}

export async function removeBooking(id: string) {
  await guard();
  await deleteBooking(id);
  revalidatePath("/admin");
}

export async function addManual(fd: FormData): Promise<string | null> {
  await guard();
  const from = String(fd.get("from") || "");
  const to = String(fd.get("to") || "") || from;
  const name = String(fd.get("name") || "").trim();
  if (!from || to < from) return "Bitte Datum prüfen.";
  if (!name) return "Bitte einen Namen eintragen.";
  const blocked = new Set(blockedDays(await allBookings()));
  if (daysBetween(from, to).some((d) => blocked.has(d))) return "An diesen Tagen ist der Bus schon vergeben.";
  await saveBooking({
    id: newId(),
    from,
    to,
    time: String(fd.get("time") || ""),
    name,
    phone: String(fd.get("phone") || "").trim(),
    email: "",
    note: String(fd.get("note") || "").trim(),
    status: "bestaetigt",
    createdAt: Date.now(),
    manual: true,
  });
  revalidatePath("/admin");
  return null;
}
