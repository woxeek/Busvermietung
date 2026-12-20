import { site } from "@/site.config";

export const metadata = { title: `Impressum – ${site.name}` };

export default function Impressum() {
  return (
    <main className="wrap narrow legal">
      <a href="/" className="back">← Zurück</a>
      <h1>Impressum</h1>
      <p>
        <b>{site.name}</b>
        <br />
        {site.owner}
        <br />
        {site.address}
        <br />
        Telefon: {site.phone}
        <br />
        E-Mail: {site.email}
      </p>
      <p>Gewerbe: Vermietung von Kraftfahrzeugen ohne Beistellung eines Lenkers. Behörde: BH Mistelbach.</p>

      <h2>Datenschutz</h2>
      <p>
        Wenn du über das Formular eine Reservierung anfragst, speichern wir Name, Telefonnummer, E-Mail und Nachricht nur, um
        deine Anfrage zu bearbeiten und dich zu kontaktieren. Die Daten werden nicht an Dritte weitergegeben und nach
        Abschluss der Vermietung gelöscht, sofern keine gesetzliche Aufbewahrungspflicht besteht. Du kannst jederzeit
        Auskunft oder Löschung verlangen: {site.email}
      </p>
    </main>
  );
}
