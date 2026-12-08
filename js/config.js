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
  // Die ersten "galleryPreview" Fotos sind sofort sichtbar, der Rest per "Mehr Fotos".
  // Quelle der Fotos: eigene Uploads des Ladens im Google-Profil ("Vom Inhaber").
  // Pro Foto optional:
  //   pos:  sichtbarer Ausschnitt in der Vorschau-Kachel, "X% Y%"
  //         (0% = links/oben, 100% = rechts/unten, Standard "50% 50%")
  //   wide: true = Querformat-Foto, nimmt zwei Kacheln Breite ein
  // Die vergrößerte Ansicht zeigt immer das ganze Foto.
  galleryPreview: 7,
  gallery: [
    { src: "img/galerie/laden-innen.jpg", pos: "50% 40%", alt: "Innenansicht mit Waben-Lichtdecke, Barberstühlen und Postern" },
    { src: "img/galerie/barber-bei-der-arbeit-1.jpg", pos: "50% 45%", alt: "Barber schneidet einem Kunden die Haare" },
    { src: "img/galerie/haar-design.jpg", pos: "40% 50%", wide: true, alt: "Rasiertes Haar-Design am Hinterkopf" },
    { src: "img/galerie/fade-1.jpg", pos: "50% 35%", alt: "Kunde mit frischem Fade-Schnitt im Barberstuhl" },
    { src: "img/galerie/bob-schnitt.jpg", pos: "50% 65%", alt: "Frisch geschnittener Bob" },
    { src: "img/galerie/bart-1.jpg", pos: "50% 50%", alt: "Gepflegter Vollbart mit scharfen Konturen" },
    { src: "img/galerie/design-schnitt.jpg", pos: "50% 0%", alt: "Haarschnitt mit Linien-Design" },
    { src: "img/galerie/laden-aussen.jpg", pos: "50% 50%", alt: "Außenansicht von B&B Barber in der Auestraße" },
    { src: "img/galerie/schnitt-blond.jpg", pos: "50% 10%", alt: "Blonder Haarschnitt mit Linien-Design" },
    { src: "img/galerie/fade-2.jpg", pos: "50% 0%", alt: "Sauberer Fade-Übergang" },
    { src: "img/galerie/b-und-b-umhang.jpg", pos: "50% 25%", alt: "Kunde im B&B-Umhang mit frischem Nackenschnitt" },
    { src: "img/galerie/bart-2.jpg", pos: "50% 40%", alt: "Bart frisch in Form gebracht" },
    { src: "img/galerie/laden-1.jpg", pos: "50% 35%", alt: "Innenansicht von B&B Barber mit Barberstühlen und Waben-Lichtdecke" },
    { src: "img/galerie/fade-3.jpg", pos: "50% 35%", alt: "Fade-Schnitt von der Seite" },
    { src: "img/galerie/schnitt-hinten.jpg", pos: "50% 10%", alt: "Haarschnitt von hinten" },
    { src: "img/galerie/barber-bei-der-arbeit-2.jpg", pos: "50% 30%", alt: "Barber bei der Arbeit" },
    { src: "img/galerie/schnitt-styling.jpg", pos: "50% 30%", alt: "Fertiger Schnitt mit Styling" },
    { src: "img/galerie/damenschnitt.jpg", pos: "50% 45%", alt: "Kurzer Damenhaarschnitt" },
    { src: "img/galerie/barber-bei-der-arbeit-3.jpg", pos: "50% 30%", alt: "Haarschnitt im Barberstuhl" },
    { src: "img/galerie/laden-arbeit.jpg", pos: "50% 45%", alt: "Betrieb im Laden" },
    { src: "img/galerie/ladenhund.jpg", pos: "50% 45%", wide: true, alt: "Der Ladenhund im Barbershop" },
    { src: "img/galerie/5-jahre.jpg", pos: "50% 50%", alt: "Kunstwerk zum 5-jährigen Jubiläum von B&B Barber" },
  ],

  // Für die Datenschutzerklärung: wo die Seite gehostet wird
  hosting: "Anbieter, Anschrift (wird nach Wahl des Hosters ergänzt)",
};
