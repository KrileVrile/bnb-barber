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
  owner: "Deniz Sertel",

  // Geschäfts-E-Mail: hierhin gehen alle Terminanfragen
  email: "info@beispiel.de",

  phone: "06232 6842663",

  // WhatsApp-Nummer nur Ziffern mit Ländervorwahl, z. B. "4915112345678".
  // Leer lassen = kein WhatsApp-Button.
  whatsapp: "",

  // Instagram-Profil-Link (leer = ausgeblendet)
  instagram: "https://www.instagram.com/bb_barbershop_speyer/",

  // Google-Unternehmensprofil: Bewertungsstand bitte ab und zu aktualisieren
  google: {
    placeId: "ChIJRW-Wj7y2l0cRDlC5fSsZ94Q",
    rating: 4.4,
    count: 148,
    // Anzahl Bewertungen je Sternezahl: [5★, 4★, 3★, 2★, 1★]
    breakdown: [112, 13, 5, 0, 18],
    asOf: "08.12.2026",
  },

  // Optionale Kundenstimmen (z. B. ausgewählte Google-Bewertungen, mit Erlaubnis
  // der Verfasser). Format: { name: "Max M.", stars: 5, text: "…" }
  reviews: [],

  address: {
    street: "Auestraße 3",
    zip: "67346",
    city: "Speyer",
  },

  // Genauer Suchbegriff für Google Maps (so heißt der Eintrag bei Google)
  mapsQuery: "Barbershop B&B, Auestraße 3, 67346 Speyer",

  // Öffnungszeiten: ["von", "bis"] oder null = geschlossen
  hours: {
    mo: ["09:00", "18:00"],
    di: ["09:00", "18:00"],
    mi: ["09:00", "18:00"],
    do: ["09:00", "18:00"],
    fr: ["09:00", "18:00"],
    sa: ["09:00", "17:00"],
    so: null,
  },

  // Raster für Uhrzeiten im Terminformular (Minuten)
  slotMinutes: 30,
  // Wie viele Tage im Voraus gebucht werden kann
  bookingDaysAhead: 60,

  // Leistungen (laut Google-Profil). price: Zahl in Euro oder null = "auf Anfrage".
  // duration (Minuten, optional): wird angezeigt und bestimmt die letzte buchbare
  // Uhrzeit. Ohne Angabe wird nichts angezeigt und mit slotMinutes gerechnet.
  services: [
    { id: "herren", name: "Herrenhaarschnitt", desc: "Beratung, Schnitt & Styling", price: null },
    { id: "fade", name: "Fade-Schnitt", desc: "Low, Mid oder Skin Fade – sauberer Übergang", price: null },
    { id: "damen", name: "Damenhaarschnitt", desc: "Schnitt & Styling", price: null },
    { id: "bart", name: "Bart rasieren & stylen", desc: "Rasur, Konturen und Form", price: null },
    { id: "kombi", name: "Haarschnitt + Bart", desc: "Das Komplettpaket", price: null },
    { id: "augenbrauen", name: "Augenbrauen mit Faden", desc: "Zupfen in Fadentechnik", price: null },
    { id: "waxing", name: "Ohren- & Nasenwaxing", desc: "Schnell und gründlich", price: null },
  ],

  // Galerie: neue Fotos in den Ordner img/galerie/ legen und hier eine Zeile ergänzen.
  gallery: [
    { src: "img/galerie/laden-1.jpg", alt: "Innenansicht von B&B Barber mit Barberstühlen und Waben-Lichtdecke" },
  ],

  // Für die Datenschutzerklärung: wo die Seite gehostet wird
  hosting: "Anbieter, Anschrift (wird nach Wahl des Hosters ergänzt)",
};
