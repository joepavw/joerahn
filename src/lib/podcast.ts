// Holt beim Bauen der Seite die neueste Folge der Napfgespräche aus dem
// Podcast-Feed. Schlägt der Abruf fehl, gibt es null zurück und die Seite
// zeigt nur den Link zum Podcast – der Build bricht nicht ab.
const FEED = 'https://napfgespraeche.podigee.io/feed/mp3';

export interface Folge {
  titel: string;
  beschreibung: string;
  datum: string;
  datumIso: string;
  link: string;
  audio: string;
  dauer: string;
}

const entschluessle = (t: string) =>
  t
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .trim();

const feld = (item: string, name: string) => {
  const m = item.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return m ? entschluessle(m[1]) : '';
};

export async function neuesteFolge(): Promise<Folge | null> {
  try {
    const antwort = await fetch(FEED, { signal: AbortSignal.timeout(15000) });
    if (!antwort.ok) return null;
    const xml = await antwort.text();
    const item = xml.match(/<item>([\s\S]*?)<\/item>/)?.[1];
    if (!item) return null;
    const audio = item.match(/<enclosure[^>]*url="([^"]+)"/)?.[1]?.replace(/&amp;/g, '&') ?? '';
    const zeit = new Date(feld(item, 'pubDate'));
    const sekunden = Number(feld(item, 'itunes:duration'));
    const titel = feld(item, 'title');
    if (!titel || !audio || !audio.startsWith('https://') || Number.isNaN(zeit.getTime())) return null;
    return {
      titel,
      beschreibung: feld(item, 'description'),
      datum: zeit.toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Berlin' }),
      datumIso: zeit.toISOString().slice(0, 10),
      link: feld(item, 'link') || 'https://napfgespraeche.podigee.io/',
      audio,
      dauer: sekunden > 0 ? `${Math.round(sekunden / 60)} Minuten` : '',
    };
  } catch {
    return null;
  }
}
