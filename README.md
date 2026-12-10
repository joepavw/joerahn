# joerahn.com

Website von Joe Rahn, gebaut mit [Astro](https://astro.build). Statische Seiten, keine Cookies, keine Drittanbieter.

## Wo steht was?

- `src/data/site.ts` – Stammdaten: Name, Firma, Kontakt, Navigation, Fakten der Startseite
- `src/data/seiten.ts` – Texte aller Unterseiten und Blogbeiträge
- `src/pages/[slug].astro` – Layout der Unterseiten (Frage, Kurzantwort, Abschnitte, FAQ, Autor)
- `src/lib/schema.ts` – strukturierte Daten (Person, Organisation, Website)
- `src/pages/llms.txt.ts` – erzeugt `/llms.txt` aus den Seitendaten
- `public/.htaccess` – Weiterleitung auf https://www.joerahn.com, Cache-Regeln

## Regeln für Inhalte

- Nur belegbare Aussagen. Keine Kunden- oder Partnernamen ohne Freigabe.
- Keine Ranking- oder Erfolgsgarantien.
- Zahlen nur mit Quelle und Datum.
- Bei Änderungen `stand` und `standIso` in `src/data/seiten.ts` anpassen.

## Lokal ansehen

```
npm install
npm run dev
```

## Veröffentlichen

Jeder Push auf `main` baut die Seite. Hochgeladen wird bis zur Freigabe nur von Hand (Actions → „Run workflow“) und nur, wenn im Repository
die Secrets `FTP_SERVER`, `FTP_USERNAME` und `FTP_PASSWORD` hinterlegt sind
(Settings → Secrets and variables → Actions). Der Upload löscht nichts auf dem
Server.
