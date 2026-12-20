// ─────────────────────────────────────────────────────────────
//  ALLE TEXTE, PREISE & KONTAKTDATEN – nur hier ändern
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Weinviertler Busvermietung",
  short: "Weinviertler",
  claim: "Transporter mieten in Mistelbach",
  van: "Mercedes-Benz Vito Kastenwagen",

  // Kontakt (TODO: echte Daten eintragen)
  phone: "+43 660 0000000",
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

  specs: [
    { k: "Sitze", v: "2 + Fahrer" },
    { k: "Laderaum", v: "ca. 5,5 m³" },
    { k: "Ladelänge", v: "ca. 2,8 m" },
    { k: "Nutzlast", v: "ca. 1.000 kg" },
    { k: "Führerschein", v: "Klasse B" },
    { k: "Getriebe", v: "Schaltung" },
  ],

  faq: [
    {
      q: "Welchen Führerschein brauche ich?",
      a: "Ein normaler Führerschein der Klasse B reicht. Du solltest ihn seit mindestens 2 Jahren haben.",
    },
    {
      q: "Wie läuft die Reservierung ab?",
      a: "Du wählst online deine Tage und schickst die Anfrage. Wir melden uns kurz per Telefon oder WhatsApp und bestätigen den Termin.",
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
