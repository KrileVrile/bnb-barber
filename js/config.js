/* =====================================================================
   B&B BARBER – ZENTRALE EINSTELLUNGEN
   Alles, was sich am Laden ändern kann, steht hier. Die Seiten lesen
   diese Werte automatisch aus.
   Solange "email" oder "street" noch Beispielwerte enthalten, läuft die
   Seite im Demo-Modus (Terminanfragen werden dann NICHT verschickt).
   ===================================================================== */
window.SITE = {
  name: "B&B Barber",
  domain: "https://bnb-barber.de",

  // Inhaber (für Impressum)
  owner: "Vorname Nachname",

  // Geschäfts-E-Mail: hierhin gehen alle Terminanfragen
  email: "info@beispiel.de",

  phone: "+49 000 0000000",

  // WhatsApp-Nummer nur Ziffern mit Ländervorwahl, z. B. "4915112345678".
  // Leer lassen = kein WhatsApp-Button.
  whatsapp: "",

  // Instagram-Profil-Link, z. B. "https://instagram.com/bnb.barber" (leer = ausgeblendet)
  instagram: "",

  address: {
    street: "Auestraße 3",
    zip: "67346",
    city: "Speyer",
  },

  // Genauer Suchbegriff für Google Maps (so heißt der Eintrag bei Google)
  mapsQuery: "Barbershop B&B, Auestraße 3, 67346 Speyer",

  // Öffnungszeiten: ["von", "bis"] oder null = geschlossen
  hours: {
    mo: ["09:00", "19:00"],
    di: ["09:00", "19:00"],
    mi: ["09:00", "19:00"],
    do: ["09:00", "19:00"],
    fr: ["09:00", "19:00"],
    sa: ["09:00", "16:00"],
    so: null,
  },

  // Raster für Uhrzeiten im Terminformular (Minuten)
  slotMinutes: 30,
  // Wie viele Tage im Voraus gebucht werden kann
  bookingDaysAhead: 60,

  // Leistungen & Preise (Beispielwerte – bitte anpassen)
  services: [
    { id: "haarschnitt", name: "Haarschnitt", desc: "Beratung, Schnitt, Waschen & Styling", duration: 30, price: 20 },
    { id: "fade", name: "Fade / Skin Fade", desc: "Sauberer Übergang bis auf die Haut", duration: 40, price: 25 },
    { id: "maschine", name: "Maschinenschnitt", desc: "Eine Länge, schnell & sauber", duration: 20, price: 15 },
    { id: "bart", name: "Bart trimmen & Konturen", desc: "In Form bringen, Linien mit der Klinge", duration: 20, price: 12 },
    { id: "rasur", name: "Klassische Nassrasur", desc: "Mit heißem Tuch & Klinge", duration: 30, price: 15 },
    { id: "kombi", name: "Haarschnitt + Bart", desc: "Das Komplettpaket", duration: 50, price: 30 },
    { id: "kinder", name: "Kinderhaarschnitt", desc: "Bis 12 Jahre", duration: 25, price: 15 },
    { id: "augenbrauen", name: "Augenbrauen", desc: "Zupfen oder Faden", duration: 10, price: 5 },
  ],

  // Galerie: neue Fotos in den Ordner img/galerie/ legen und hier eine Zeile ergänzen.
  gallery: [
    { src: "img/galerie/laden-1.jpg", alt: "Innenansicht von B&B Barber mit Barberstühlen und Waben-Lichtdecke" },
  ],

  // Für die Datenschutzerklärung: wo die Seite gehostet wird
  hosting: "Anbieter, Anschrift (wird nach Wahl des Hosters ergänzt)",
};
