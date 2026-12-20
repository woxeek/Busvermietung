// ─────────────────────────────────────────────────────────────
//  ALLE TEXTE, PREISE & KONTAKTDATEN – nur hier ändern
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Weinviertler Busvermietung",
  short: "Weinviertler",
  claim: "Transporter mieten in Mistelbach",
  van: "Mercedes-Benz Vito Kastenwagen",

  // Kontakt (TODO: echte Daten eintragen)
  phone: "+43 660 6690064",
  email: "info@weinviertler-busvermietung.at",
  address: "Musterstraße 1, 2130 Mistelbach",
  owner: "Max Mustermann",

  // Übergabe-Uhrzeiten zur Auswahl im Formular
  pickupTimes: ["07:00", "08:00", "09:00", "10:00", "12:00", "14:00", "16:00", "18:00"],

  // Preise in Euro (TODO: echte Preise eintragen)
  prices: [
    { label: "1 Tag", price: 79, note: "bis 24 Stunden" },
    { label: "Wochenende", price: 149, note: "Fr. Abend – Mo. Früh", highlight: true },
    { label: "Woche", price: 399, note: "7 Tage" },
  ],
  pricePerDay: 79,
  includedKm: 150, // inkl. km pro Tag
  extraKm: 0.3, // € pro Mehrkilometer
  deposit: 300, // Kaution in €

  // Laderaum in mm – Werte für Vito Kastenwagen "lang" (Mercedes-Angaben).
  // TODO prüfen: kompakt = 2586 mm / 5,5 m³ · lang = 2831 mm / 6,0 m³ · extralang = 3061 mm / 6,6 m³
  cargo: {
    length: 2831,
    width: 1680,
    betweenArches: 1270,
    height: 1390,
    volume: "6,0",
  },
  payload: "ca. 1.000 kg",

  specs: [
    { k: "Sitze", v: "2 + Fahrer" },
    { k: "Führerschein", v: "Klasse B" },
    { k: "Nutzlast", v: "ca. 1.000 kg" },
  ],

  faq: [
    {
      q: "Welchen Führerschein brauche ich?",
      a: "Ein normaler Führerschein der Klasse B reicht. Du solltest ihn seit mindestens 2 Jahren haben.",
    },
    {
      q: "Wie läuft die Reservierung ab?",
      a: "Entweder online: Tage im Kalender wählen und Anfrage senden – sobald wir den Termin bestätigen, bekommst du automatisch eine E-Mail. Oder einfach anrufen, dann tragen wir dich direkt ein.",
    },
    {
      q: "Muss ich vollgetankt zurückgeben?",
      a: "Ja – voll übernommen, voll zurück. So ist es für alle fair.",
    },
    {
      q: "Was brauche ich bei der Abholung?",
      a: `Führerschein, Ausweis und die Kaution von ${300} € (bar). Die Kaution bekommst du bei der Rückgabe sofort zurück.`,
    },
    {
      q: "Darf ich ins Ausland fahren?",
      a: "Nach Absprache gerne – sag uns einfach vorher Bescheid.",
    },
  ],
};

export const telHref = `tel:${site.phone.replace(/[^\d+]/g, "")}`;
