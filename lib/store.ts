import "server-only";
import { Redis } from "@upstash/redis";
import { promises as fs } from "fs";
import path from "path";
import type { Booking } from "./bookings";

const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const redis = url && token ? new Redis({ url, token }) : null;
const KEY = "busvermietung:bookings";

// Lokaler Fallback (nur zum Testen am eigenen PC)
const FILE = path.join(process.cwd(), ".data", "bookings.json");
async function readFile(): Promise<Record<string, Booking>> {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8"));
  } catch {
    return {};
  }
}
async function writeFile(data: Record<string, Booking>) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(data, null, 2));
}

export async function allBookings(): Promise<Booking[]> {
  let map: Record<string, Booking | string> | null;
  if (redis) map = await redis.hgetall<Record<string, Booking>>(KEY);
  else map = await readFile();
  return Object.values(map || {})
    .map((v) => (typeof v === "string" ? (JSON.parse(v) as Booking) : v))
    .sort((a, b) => a.from.localeCompare(b.from));
}

export async function getBooking(id: string): Promise<Booking | null> {
  return (await allBookings()).find((b) => b.id === id) || null;
}

export async function saveBooking(b: Booking) {
  if (redis) await redis.hset(KEY, { [b.id]: JSON.stringify(b) });
  else {
    const d = await readFile();
    d[b.id] = b;
    await writeFile(d);
  }
}

export async function deleteBooking(id: string) {
  if (redis) await redis.hdel(KEY, id);
  else {
    const d = await readFile();
    delete d[id];
    await writeFile(d);
  }
}

export const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
