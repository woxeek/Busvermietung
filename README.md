# Weinviertler Busvermietung

Web na prenájom dodávky (Mercedes Vito Kastenwagen) v Mistelbachu, s online rezerváciou a jednoduchým adminom.

- `/` – web s kalendárom voľných dní a formulárom
- `/admin` – správa rezervácií (heslo), optimalizované na mobil

## Čo treba upraviť
Všetky texty, ceny, telefón, adresa a Impressum sú v **`site.config.ts`** (označené `TODO`).

## Nasadenie na Vercel (cca 5 min)
1. Importuj repo na vercel.com.
2. **Storage → Upstash for Redis** → pripoj k projektu (env premenné `KV_REST_API_URL` a `KV_REST_API_TOKEN` sa doplnia samé).
3. **Settings → Environment Variables**:
   - `ADMIN_PASSWORD` – heslo pre kamaráta (povinné)
   - voliteľne e-maily cez [resend.com](https://resend.com): `RESEND_API_KEY`, `NOTIFY_EMAIL` (kam príde upozornenie o novej rezervácii), `MAIL_FROM`
4. Redeploy. Hotovo.

Bez Resend to funguje tiež – kamarát vidí rezervácie v `/admin` a zákazníkovi napíše jedným tlačidlom cez WhatsApp (text sa predvyplní).

## Ako to funguje pre kamaráta
1. Otvorí `tvojadomena.at/admin` na mobile, zadá heslo (ostane prihlásený 6 mesiacov). Tip: „Pridať na plochu“ → funguje ako appka.
2. Záložka **Neu** – nové žiadosti: **✓ Bestätigen** alebo **✕ Absagen**.
3. **Anrufen / WhatsApp** – kontakt so zákazníkom jedným ťuknutím.
4. **Fix** – potvrdené termíny, **Kalender** – prehľad obsadenosti, **Archiv** – staré/zrušené.
5. **+ Termin selbst eintragen** – keď niekto zavolá, zapíše termín ručne (deň sa hneď zablokuje na webe).

Nová žiadosť blokuje dni hneď (aby neprišli dve na ten istý termín). Po zrušení sa dni znova uvoľnia.

## Lokálne
```bash
npm install
ADMIN_PASSWORD=test npm run dev
```
Bez Redis sa dáta ukladajú do `.data/bookings.json` (len na testovanie).

## Fotka a Laderaum
`public/img/vito.webp` je vlastná fotka auta s odstráneným pozadím. Keď budeš mať fotku vo vyššom rozlíšení (originál z iPhonu), pošli ju a vymením ju.
Rozmery nákladového priestoru sú v `site.config.ts` → `cargo` (teraz verzia „lang“: 2,83 m / 6,0 m³). Ak je auto „kompakt“ alebo „extralang“, zmeň tam dĺžku a objem.
