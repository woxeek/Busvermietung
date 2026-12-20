import "server-only";
import { cookies } from "next/headers";
import { createHash } from "crypto";

const COOKIE = "bv_admin";
const tokenFor = (pw: string) => createHash("sha256").update("bv::" + pw).digest("hex");

export async function isAdmin() {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) return false;
  const c = (await cookies()).get(COOKIE)?.value;
  return c === tokenFor(pw);
}

export async function login(pw: string) {
  const real = process.env.ADMIN_PASSWORD;
  if (!real || pw.trim() !== real) return false;
  (await cookies()).set(COOKIE, tokenFor(real), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 180, // 6 Monate eingeloggt bleiben
    path: "/",
  });
  return true;
}

export async function logout() {
  (await cookies()).delete(COOKIE);
}
