import { isAdmin } from "@/lib/auth";
import { allBookings } from "@/lib/store";
import { loginAction } from "./actions";
import AdminBoard from "./AdminBoard";
import { mailEnabled } from "@/lib/mail";
import { site } from "@/site.config";

export const dynamic = "force-dynamic";
export const metadata = { title: `Verwaltung – ${site.name}`, robots: { index: false, follow: false } };

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ falsch?: string }> }) {
  const sp = await searchParams;

  if (!(await isAdmin()))
    return (
      <main className="adm-login">
        <form action={loginAction} className="login-card">
          <span className="logo-mark big">W</span>
          <h1>Verwaltung</h1>
          <p>Passwort eingeben, um die Reservierungen zu sehen.</p>
          <input name="pw" type="password" placeholder="Passwort" autoFocus required autoComplete="current-password" />
          {sp.falsch && <p className="err">Falsches Passwort. Bitte nochmal.</p>}
          {!process.env.ADMIN_PASSWORD && (
            <p className="err">Es ist noch kein ADMIN_PASSWORD eingerichtet (siehe README).</p>
          )}
          <button className="btn primary full">Anmelden</button>
          <a href="/" className="back">← zur Website</a>
        </form>
      </main>
    );

  const bookings = await allBookings();
  return <AdminBoard bookings={bookings} mail={mailEnabled()} />;
}
