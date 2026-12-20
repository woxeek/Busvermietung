import "server-only";

/** Schickt eine E-Mail über Resend – nur wenn RESEND_API_KEY gesetzt ist. */
export async function sendMail(to: string, subject: string, text: string) {
  const key = process.env.RESEND_API_KEY;
  if (!key || !to) return;
  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.MAIL_FROM || "Busvermietung <onboarding@resend.dev>",
        to: [to],
        subject,
        text,
      }),
    });
  } catch (e) {
    console.error("Mail fehlgeschlagen", e);
  }
}
