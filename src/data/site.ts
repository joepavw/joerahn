// Stammdaten der Seite an einem Ort. Wer Kontaktdaten oder Fakten ändern will,
// ändert sie hier – das Layout bleibt unberührt.
//
// Regel für alle Angaben: nur, was belegbar ist. Keine Kundennamen, Partner
// oder Zahlen ohne Nachweis eintragen.

export const person = {
  name: 'Joe Rahn',
  nameVoll: 'Joachim Rahn',
  rolle: 'GEO/AEO-Stratege, Journalist und Podcaster',
  claim: 'Sichtbarkeit in Suchmaschinen und KI-Antworten',
  firma: 'Pet & VoiceWorker UG',
  firmaVoll: 'Pet & VoiceWorker UG (haftungsbeschränkt)',
  agentur: 'Pawthority',
  registergericht: 'Amtsgericht Leer',
  registernummer: 'HRB 207890',
  ustId: 'DE459300628',
  strasse: 'Firreler Straße 35',
  plz: '26835',
  ort: 'Hesel',
  region: 'Ostfriesland',
  telefon: { anzeige: '04946 899 855 5', link: '+4949468998555' },
  email: 'mail@joerahn.com',
};

// Öffentliche Profile, die dieselbe Person zeigen (für "sameAs").
export const profile = [
  'https://napfgespraeche.podigee.io/',
];

export const navigation = [
  { href: '/geo-aeo-beratung/', label: 'GEO/AEO-Beratung' },
  { href: '/online-marketing/', label: 'Online-Marketing' },
  { href: '/tierernaehrung-verhalten/', label: 'Tierernährung & Verhalten' },
  { href: '/podcasts-journalismus/', label: 'Podcasts & Journalismus' },
  { href: '/sprecher-voice-over/', label: 'Sprecher' },
  { href: '/blog/', label: 'Blog' },
  { href: '/ueber-mich/', label: 'Über mich' },
];

export const felder = [
  {
    href: '/geo-aeo-beratung/',
    t: 'GEO/AEO-Beratung',
    d: 'Ich mache Marken in Google, ChatGPT, Gemini und Perplexity auffindbar und zitierbar: Audit, Inhalte, strukturierte Daten, Messung.',
  },
  {
    href: '/online-marketing/',
    t: 'Online-Marketing & Web Business',
    d: 'Online-Strategie, Suchmaschinenoptimierung, Website-Optimierung und Projektleitung – Erfahrung aus rund 200 Webprojekten.',
  },
  {
    href: '/tierernaehrung-verhalten/',
    t: 'Tierernährung & Verhalten',
    d: 'Als Tierpsychologe und Diätetiker für Hunde und Katzen berate ich Halter und prüfe Fachinhalte für Marken.',
  },
  {
    href: '/podcasts-journalismus/',
    t: 'Podcasts & Journalismus',
    d: 'Host der „Napfgespräche“ und weiterer Tier-Podcasts. Recherche, Interviews und Fachartikel mit offengelegten Quellen.',
  },
  {
    href: '/sprecher-voice-over/',
    t: 'Sprecher & Hörbuch',
    d: 'Erklärvideos, Werbung, Hörbücher, Telefonansagen: dialektfreie, tiefe Stimme, Aufnahme im eigenen Studio.',
  },
];

// Kurze, nachprüfbare Fakten für die Startseite und die llms.txt.
export const fakten = [
  { t: 'Sitz', d: 'Hesel, Ostfriesland (Niedersachsen)' },
  { t: 'Unternehmen', d: 'Geschäftsführer der Pet & VoiceWorker UG (haftungsbeschränkt)' },
  { t: 'Agentur', d: 'Pawthority – GEO/AEO für Heimtiermarken im deutschsprachigen Raum' },
  { t: 'Podcast', d: '„Napfgespräche“ mit Sabine Thöne-Groß, über 100 Folgen' },
  { t: 'Ausbildung', d: 'Tierpsychologie, Diätetik und Tierernährungsberatung; Informationselektroniker, Studium der Nachrichtentechnik (FH)' },
  { t: 'Sprachen', d: 'Deutsch (Muttersprache), Englisch (fließend)' },
];

// Erscheinungsbild der ganzen Seite: 'hell' oder 'dunkel'. Die Farben beider
// Fassungen stehen in src/styles/global.css. Zum Ausprobieren lässt sich der
// Wert beim Bauen überschreiben: THEMA=dunkel npm run build
export const thema: 'hell' | 'dunkel' = process.env.THEMA === 'dunkel' ? 'dunkel' : 'hell';
