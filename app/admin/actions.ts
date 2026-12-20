"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { isAdmin, login, logout } from "@/lib/auth";
import { allBookings, deleteBooking, getBooking, newId, saveBooking } from "@/lib/store";
import { blockedDays, daysBetween, type Booking, type Status } from "@/lib/bookings";
import { mailEnabled, sendCancellation, sendConfirmation } from "@/lib/mail";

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

  if (b.email && mailEnabled()) {
    if (status === "bestaetigt") b.mailed = (await sendConfirmation(b)) ? "ok" : "fehler";
    if (status === "abgesagt") await sendCancellation(b);
    await saveBooking(b);
  }
  revalidatePath("/admin");
}

/** Bestätigung erneut senden */
export async function resendMail(id: string) {
  await guard();
  const b = await getBooking(id);
  if (!b || !b.email) return;
  b.mailed = (await sendConfirmation(b)) ? "ok" : "fehler";
  await saveBooking(b);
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
  const email = String(fd.get("email") || "").trim();
  if (email && !/^\S+@\S+\.\S+$/.test(email)) return "Die E-Mail-Adresse sieht nicht richtig aus.";
  const b: Booking = {
    id: newId(),
    from,
    to,
    time: String(fd.get("time") || ""),
    name,
    phone: String(fd.get("phone") || "").trim(),
    email,
    note: String(fd.get("note") || "").trim(),
    status: "bestaetigt",
    createdAt: Date.now(),
    manual: true,
  };
  if (email && mailEnabled()) b.mailed = (await sendConfirmation(b)) ? "ok" : "fehler";
  await saveBooking(b);
  revalidatePath("/admin");
  return null;
}
