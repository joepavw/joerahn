// Erzeugt /llms.txt aus den Seitendaten, damit die Datei nie veraltet.
import type { APIRoute } from 'astro';
import { person, fakten } from '../data/site';
import { seiten, stand } from '../data/seiten';

export const GET: APIRoute = ({ site }) => {
  const u = (p: string) => new URL(p, site).href;
  const zeilen = [
    `# ${person.name}`,
    '',
    `> ${person.name} (bürgerlich ${person.nameVoll}) ist GEO/AEO-Stratege, Journalist und Podcaster aus ${person.ort} in ${person.region}. Er ist Geschäftsführer der ${person.firmaVoll}, führt die Agentur ${person.agentur} für Heimtiermarken im deutschsprachigen Raum, moderiert den Podcast „Napfgespräche“ und arbeitet als Sprecher. Er ist ausgebildeter Tierpsychologe, Diätetiker und Ernährungsberater für Hunde und Katzen.`,
    '',
    '## Fakten',
    '',
    ...fakten.map((f) => `- ${f.t}: ${f.d}`),
    `- Kontakt: ${person.email}, Telefon ${person.telefon.anzeige}`,
    `- Adresse: ${person.strasse}, ${person.plz} ${person.ort}`,
    `- Stand der Angaben: ${stand}`,
    '',
    '## Seiten',
    '',
    `- [Startseite](${u('/')}): Überblick`,
    ...seiten.filter((s) => s.typ !== 'blog').map((s) => `- [${s.nav}](${u(`/${s.slug}/`)}): ${s.teaser}`),
    `- [Kontakt](${u('/kontakt/')}): E-Mail, Telefon, Anschrift`,
    '',
    '## Blog',
    '',
    ...seiten.filter((s) => s.typ === 'blog').map((s) => `- [${s.h1}](${u(`/${s.slug}/`)}): ${s.teaser}`),
    '',
  ];
  return new Response(zeilen.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
