// Strukturierte Daten (Schema.org), die auf mehreren Seiten gleich sind.
import { person, profile } from '../data/site';

export const ids = (site: URL | undefined) => ({
  person: new URL('/ueber-mich/#joe-rahn', site).href,
  firma: new URL('/#unternehmen', site).href,
  website: new URL('/#website', site).href,
  start: new URL('/', site).href,
});

export function personSchema(site: URL | undefined, bild?: string) {
  const id = ids(site);
  return {
    '@type': 'Person',
    '@id': id.person,
    name: person.name,
    alternateName: person.nameVoll,
    givenName: 'Joachim',
    familyName: 'Rahn',
    jobTitle: person.rolle,
    description:
      'GEO/AEO-Stratege, Journalist und Podcaster aus Hesel in Ostfriesland. Tierpsychologe, Diätetiker und Ernährungsberater für Hunde und Katzen, Sprecher.',
    url: new URL('/ueber-mich/', site).href,
    ...(bild ? { image: new URL(bild, site).href } : {}),
    email: person.email,
    telephone: person.telefon.link,
    address: {
      '@type': 'PostalAddress',
      streetAddress: person.strasse,
      postalCode: person.plz,
      addressLocality: person.ort,
      addressRegion: 'Niedersachsen',
      addressCountry: 'DE',
    },
    worksFor: { '@id': id.firma },
    knowsLanguage: ['de', 'en'],
    knowsAbout: [
      'Generative Engine Optimization',
      'Answer Engine Optimization',
      'Suchmaschinenoptimierung',
      'Online-Marketing',
      'Ernährung von Hunden und Katzen',
      'Darmgesundheit und Mikrobiom bei Haustieren',
      'Tierpsychologie',
      'Kynologie',
      'Podcast-Produktion',
      'Voice-over',
    ],
    sameAs: profile,
  };
}

export function firmaSchema(site: URL | undefined) {
  const id = ids(site);
  return {
    '@type': 'Organization',
    '@id': id.firma,
    name: person.firmaVoll,
    legalName: person.firmaVoll,
    url: id.start,
    email: person.email,
    telephone: person.telefon.link,
    vatID: person.ustId,
    address: {
      '@type': 'PostalAddress',
      streetAddress: person.strasse,
      postalCode: person.plz,
      addressLocality: person.ort,
      addressRegion: 'Niedersachsen',
      addressCountry: 'DE',
    },
  };
}

export function websiteSchema(site: URL | undefined) {
  const id = ids(site);
  return {
    '@type': 'WebSite',
    '@id': id.website,
    url: id.start,
    name: 'Joe Rahn',
    inLanguage: 'de',
    publisher: { '@id': id.firma },
  };
}
