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
4. **E-maily (potvrdenie zákazníkovi)** cez [resend.com](https://resend.com) (zadarmo do 3 000 mailov/mesiac):
   1. Účet na resend.com → **Domains → Add Domain** → pridaj doménu webu (napr. `weinviertler-busvermietung.at`) a DNS záznamy, ktoré ukáže, vlož u registrátora domény. Bez overenej domény Resend posiela len na tvoj vlastný e-mail.
   2. **API Keys → Create** → skopíruj kľúč.
   3. Vo Verceli nastav:
      - `RESEND_API_KEY` – ten kľúč
      - `MAIL_FROM` – napr. `Weinviertler Busvermietung <reservierung@weinviertler-busvermietung.at>`
      - `NOTIFY_EMAIL` – e-mail kamaráta (príde mu upozornenie na každú novú žiadosť a zákazníci mu môžu odpovedať)
5. Redeploy. Hotovo.

**Ako idú e-maily:**
- Zákazník pošle žiadosť → kamarátovi príde e-mail „Neue Anfrage“.
- Kamarát v admine klikne **Bestätigen** → zákazníkovi automaticky príde pekný potvrdzovací e-mail (termín, čas, adresa, čo priniesť).
- **Absagen / Stornieren** → zákazníkovi príde e-mail, že termín nie je možný.
- **+ Termin eintragen** (telefonická rezervácia) → ak vyplní e-mail, zákazníkovi hneď príde potvrdenie.
- Na karte v admine vidí „✓ Bestätigung per E-Mail gesendet“, prípadne tlačidlo „Jetzt senden“, ak sa niečo nepodarilo.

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
