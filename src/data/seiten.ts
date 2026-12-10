// Inhalte aller Unterseiten. Jede Seite beantwortet eine konkrete Frage:
// Überschrift als Frage, Kurzantwort direkt darunter, dann Details und FAQ.
// Texte hier ändern – das Layout steht in src/pages/[slug].astro.
//
// Regeln für neue Texte: nur belegbare Aussagen über Joe Rahn, keine
// Ranking- oder Erfolgsgarantien, keine Kunden- oder Partnernamen ohne
// Freigabe, Zahlen nur mit Quelle.

export interface Abschnitt {
  h: string;
  p?: string[];
  liste?: string[];
}

export interface Seite {
  slug: string;
  nav: string;
  teaser: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  kurz: string;
  abschnitte: Abschnitt[];
  faq: { q: string; a: string }[];
  verwandt: string[];
  typ: 'leistung' | 'wissen' | 'person' | 'blog';
  // Nur Blog: Datum der ersten Veröffentlichung (ISO) und Quellen.
  datum?: string;
  quellen?: { t: string; url: string }[];
}

export const stand = 'Dezember 2026';
export const standIso = '2026-12-10';

export const seiten: Seite[] = [
  {
    slug: 'geo-aeo-beratung',
    nav: 'GEO/AEO-Beratung',
    teaser: 'Marken in Google und in KI-Antworten auffindbar und zitierbar machen.',
    title: 'GEO/AEO-Beratung: in KI-Antworten gefunden werden | Joe Rahn',
    description: 'Joe Rahn berät Marken zu GEO und AEO: Audit, zitierbare Inhalte, strukturierte Daten und Messung der Sichtbarkeit in ChatGPT, Gemini, Perplexity und Google.',
    eyebrow: 'GEO/AEO-Beratung',
    h1: 'Wie wird meine Marke in ChatGPT, Gemini und Google-KI-Antworten genannt?',
    kurz: 'KI-Systeme nennen Marken, die sie eindeutig erkennen und deren Aussagen sie belegen können. Ich prüfe, wie Ihre Marke heute in KI-Antworten und in der Google-Suche erscheint, und baue die Grundlagen dafür auf: klare Angaben zu Unternehmen und Personen, Inhalte, die Fragen direkt beantworten, saubere strukturierte Daten und Quellen, die man nachprüfen kann. Eine Garantie, zitiert zu werden, gibt es nicht – aber die Voraussetzungen lassen sich gezielt schaffen und messen.',
    abschnitte: [
      {
        h: 'Was GEO und AEO bedeuten',
        p: [
          'GEO steht für Generative Engine Optimization: Inhalte so aufbereiten, dass Sprachmodelle wie ChatGPT, Gemini oder Perplexity sie verstehen, richtig zuordnen und als Quelle nennen. AEO steht für Answer Engine Optimization: Inhalte so schreiben, dass sie eine Frage direkt beantworten – in Suchmaschinen, Sprachassistenten und KI-Antworten.',
          'Beides ersetzt die klassische Suchmaschinenoptimierung nicht, sondern baut auf ihr auf. Eine Seite, die technisch schwach ist oder niemandem eindeutig zugeordnet werden kann, wird auch von KI-Systemen selten herangezogen.',
        ],
      },
      {
        h: 'Wie ich vorgehe',
        liste: [
          'Bestandsaufnahme: Welche Fragen stellen Ihre Kunden, und welche Marken nennen die KI-Systeme heute als Antwort?',
          'Entitäten klären: einheitliche Angaben zu Unternehmen, Marke, Produkten und Fachpersonen auf der eigenen Seite und in externen Profilen.',
          'Inhalte: Seiten, die mit einer Frage beginnen, die Antwort in den ersten Sätzen geben und Aussagen mit Quellen belegen.',
          'Technik: strukturierte Daten nach Schema.org, saubere Seitenstruktur, schnelle Ladezeiten, eine llms.txt als Wegweiser für Sprachmodelle.',
          'Messung: regelmäßige Auswertung, wie oft und in welchem Zusammenhang Ihre Marke im Vergleich zu Wettbewerbern genannt wird.',
        ],
      },
      {
        h: 'Mein Maßstab für Inhalte: belegt, plausibel, unbelegt',
        p: [
          'Jede fachliche Aussage ordne ich einer von drei Stufen zu: belegt (durch eine Primärquelle gedeckt), plausibel (fachlich begründbar, aber nicht abschließend belegt) oder unbelegt. Unbelegte Aussagen streiche ich oder kennzeichne sie. Das schützt vor Abmahnungen und ist zugleich die Grundlage für das, was Google unter E-E-A-T bewertet: Erfahrung, Fachwissen, Autorität und Vertrauen.',
        ],
      },
      {
        h: 'Schwerpunkt Heimtierbranche',
        p: [
          'Mit meiner Agentur Pawthority arbeite ich vor allem für Marken der Heimtierbranche im deutschsprachigen Raum. Hier verbinde ich zwei Dinge, die selten zusammenkommen: Erfahrung im Online-Marketing und eine Ausbildung in Tierpsychologie, Diätetik und Tierernährungsberatung. Fachtexte über Futter, Darmgesundheit oder Verhalten kann ich deshalb inhaltlich prüfen, nicht nur sprachlich.',
          'Die Methode ist nicht auf die Branche beschränkt. Sie funktioniert überall dort, wo Kunden vor dem Kauf Fragen stellen und belastbare Antworten erwarten.',
        ],
      },
    ],
    faq: [
      { q: 'Was ist der Unterschied zwischen SEO, AEO und GEO?', a: 'SEO sorgt dafür, dass eine Seite in Suchmaschinen gefunden wird. AEO richtet Inhalte darauf aus, eine Frage direkt zu beantworten. GEO richtet Inhalte und Angaben so aus, dass Sprachmodelle sie verstehen und als Quelle nennen. Die drei bauen aufeinander auf.' },
      { q: 'Können Sie garantieren, dass ChatGPT meine Marke nennt?', a: 'Nein. Niemand kann das garantieren, weil die Anbieter ihre Systeme laufend ändern und nicht offenlegen, wie Quellen ausgewählt werden. Ich schaffe die Voraussetzungen und messe, ob sich die Nennungen verändern.' },
      { q: 'Was ist eine llms.txt?', a: 'Eine Textdatei im Hauptverzeichnis einer Website, die Sprachmodellen die wichtigsten Fakten und Seiten in kurzer Form nennt. Sie ist ein Vorschlag, kein verbindlicher Standard: Ob ein Anbieter sie auswertet, entscheidet er selbst. Der Aufwand ist gering, deshalb setze ich sie ein.' },
      { q: 'Wie lange dauert es, bis sich etwas ändert?', a: 'Das hängt vom Ausgangszustand ab. Technische Korrekturen und klare Angaben wirken oft innerhalb weniger Wochen in der klassischen Suche. Bei KI-Antworten ist der Zeitraum schwerer vorherzusagen. Deshalb gehört die laufende Messung fest dazu.' },
    ],
    verwandt: ['online-marketing', 'podcasts-journalismus', 'tierernaehrung-verhalten'],
    typ: 'leistung',
  },
  {
    slug: 'online-marketing',
    nav: 'Online-Marketing',
    teaser: 'Strategie, Suchmaschinenoptimierung, Kampagnen und Auswertung aus einer Hand.',
    title: 'Online-Marketing-Beratung: Strategie, SEO, Auswertung | Joe Rahn',
    description: 'Online-Marketing mit Joe Rahn: Markt- und Wettbewerbsanalyse, Suchmaschinenoptimierung, Kampagnen, Newsletter, Social Media und nachvollziehbare Auswertung.',
    eyebrow: 'Online-Marketing',
    h1: 'Was leistet ein Online-Marketing-Berater für mein Unternehmen?',
    kurz: 'Ich analysiere Markt und Wettbewerb, entwickle ein Online-Marketing-Konzept und setze es um oder begleite Ihr Team dabei: Suchmaschinenoptimierung und -werbung, Newsletter, Social Media, Shop- und Produktdarstellung. Jede Maßnahme bekommt ein Ziel und eine Kennzahl, an der Sie den Erfolg ablesen können. Ich arbeite freiberuflich, auf Wunsch auch als Interim-Kraft auf Zeit.',
    abschnitte: [
      {
        h: 'Analyse und Konzept',
        p: [
          'Am Anfang steht die Frage, wen Sie erreichen wollen und was diese Menschen suchen. Ich werte aus, wie Ihre Website heute gefunden und genutzt wird, was Wettbewerber online tun und wo Bedarf unbeantwortet bleibt. Daraus entsteht ein Konzept für Neukundengewinnung und Kundenbindung, das zu Ihrem Budget passt.',
        ],
      },
      {
        h: 'Umsetzung',
        liste: [
          'Suchmaschinenoptimierung (SEO) und Suchmaschinenwerbung (SEA): Planung, Umsetzung und laufende Verbesserung.',
          'Inhalte, die Fragen beantworten – für Suchmaschinen und für KI-Antworten.',
          'E-Mail- und Newsletter-Marketing im rechtlich sauberen Rahmen.',
          'Social Media: Kommunikationskonzept, Betreuung der Kanäle, Erfolgskontrolle.',
          'Konzeption von Shop-Lösungen und Produktdarstellungen.',
          'Aufbau und Pflege von Partnerprogrammen (Affiliate-Marketing).',
        ],
      },
      {
        h: 'Auswertung und Bericht',
        p: [
          'Ich richte die Messung so ein, dass Sie Reichweite, Nutzung und Abschlüsse nachvollziehen können, und bereite die Zahlen verständlich auf. Sie sehen, welche Maßnahme was gebracht hat und wofür das Budget als Nächstes am besten eingesetzt ist.',
        ],
      },
      {
        h: 'Woher meine Erfahrung kommt',
        p: [
          'Mein Wissen stammt aus rund 200 Webprojekten unterschiedlicher Größe: von Unternehmensseiten für Dienstleister bis zu Shopsystemen wie Magento, Shopware und Oxid, mit und ohne Anbindung an Warenwirtschaft, ERP und Fulfillment. Ich habe Web Business Management, Online-Marketing-Management und Social-Media-Management studiert und als Dozent Online-Marketing, Suchmaschinenoptimierung und Social-Media-Management unterrichtet.',
        ],
      },
    ],
    faq: [
      { q: 'Arbeiten Sie auch für kleine Unternehmen?', a: 'Ja. Der Umfang richtet sich nach Ihrem Ziel und Budget. Oft bringt eine saubere Grundlage – auffindbare Website, klare Angebote, ein gepflegtes Unternehmensprofil – mehr als viele einzelne Kampagnen.' },
      { q: 'Übernehmen Sie die Umsetzung oder nur die Beratung?', a: 'Beides ist möglich. Ich setze selbst um, leite Projekte mit Ihren Dienstleistern oder schule Ihr Team, damit es die Arbeit selbst weiterführen kann.' },
      { q: 'Woran erkenne ich, ob Online-Marketing wirkt?', a: 'An Kennzahlen, die vorab festgelegt werden, zum Beispiel Anfragen, Bestellungen oder Newsletter-Anmeldungen. Reichweite allein ist kein Erfolg, wenn daraus keine Kunden werden.' },
    ],
    verwandt: ['geo-aeo-beratung', 'aufgabenfelder-des-online-marketing-manager', 'web-business-management'],
    typ: 'leistung',
  },
  {
    slug: 'aufgabenfelder-des-online-marketing-manager',
    nav: 'Aufgaben im Online-Marketing',
    teaser: 'Welche Aufgaben ein Online-Marketing-Manager übernimmt – der Überblick.',
    title: 'Aufgabenfelder des Online-Marketing-Managers | Joe Rahn',
    description: 'Was macht ein Online-Marketing-Manager? Die Aufgabenfelder im Überblick: Analyse, Konzept, SEO und SEA, Newsletter, Social Media, Auswertung und Budget.',
    eyebrow: 'Berufsbild',
    h1: 'Welche Aufgaben hat ein Online-Marketing-Manager?',
    kurz: 'Ein Online-Marketing-Manager plant, steuert und bewertet alle Werbe- und Kommunikationsmaßnahmen eines Unternehmens im Internet. Dazu gehören Markt- und Wettbewerbsanalysen, Suchmaschinenoptimierung und -werbung, Newsletter, Social Media, die Darstellung von Produkten im Web sowie die Erfolgskontrolle mit Analyse-Werkzeugen. Häufig trägt er auch die Verantwortung für das Budget.',
    abschnitte: [
      {
        h: 'Wo Online-Marketing-Manager arbeiten',
        p: [
          'Die meisten sind angestellt – fest, in Teilzeit oder auf Zeit – und gehören zur Marketingabteilung. Andere arbeiten in Agenturen und IT-Unternehmen mit Schwerpunkt Online-Marketing, Suchmaschinen oder Social Media. Sie betreuen Geschäfte mit Endkunden (B2C) ebenso wie Geschäfte zwischen Unternehmen (B2B). Selbstständige bieten oft zusätzlich Webdesign, Programmierung oder Hosting an.',
        ],
      },
      {
        h: 'Marketing allgemein',
        liste: [
          'Markt- und Wettbewerbsanalysen',
          'Entwicklung von Online-Marketing-Konzepten zur Neukundengewinnung und Kundenbindung',
        ],
      },
      {
        h: 'Planung und Umsetzung',
        liste: [
          'Planung, Umsetzung und Verbesserung von SEO- und SEA-Kampagnen',
          'E-Mail- und Newsletter-Kampagnen',
          'Konzeption von Shop-Lösungen und Produktdarstellungen',
          'Aufbau und Pflege von Partnerprogrammen',
          'Kommunikationskonzepte für Social Media und Betreuung der Kanäle',
          'Beobachtung neuer Entwicklungen – heute vor allem der KI-Suche',
        ],
      },
      {
        h: 'Auswertung und Bericht',
        liste: [
          'Erfolgskontrolle von Maßnahmen und Kampagnen',
          'Überwachung von Nutzerzahlen und Reichweite bei Shops und Websites',
          'Einsatz von Analyse-Werkzeugen',
          'Aufbereitung und Präsentation der Ergebnisse',
          'Verantwortung für das Budget',
        ],
      },
      {
        h: 'Was sich verändert hat',
        p: [
          'Die Grundaufgaben sind seit Jahren dieselben. Verändert haben sich die Kanäle: Wo früher Bannerwerbung und das „Web 2.0“ im Mittelpunkt standen, geht es heute zusätzlich darum, in den Antworten von KI-Systemen vorzukommen. Dafür braucht es dieselbe Sorgfalt wie in der klassischen Suche – und Inhalte, die sich belegen lassen.',
          'Ich decke alle genannten Felder selbst ab und übernehme sie für Unternehmen als Berater oder auf Zeit.',
        ],
      },
    ],
    faq: [
      { q: 'Ist „Online-Marketing-Manager“ eine geschützte Berufsbezeichnung?', a: 'Nein. Die Bezeichnung ist gesetzlich nicht geschützt. Umso wichtiger sind nachweisbare Ausbildung, Projekterfahrung und Arbeitsproben.' },
      { q: 'Was unterscheidet ihn vom Web Business Manager?', a: 'Der Online-Marketing-Manager verantwortet Werbung und Kommunikation im Netz. Der Web Business Manager schaut auf das gesamte Online-Geschäft: Strategie, Geschäftsmodell, Website, Abläufe – das Marketing ist ein Teil davon.' },
    ],
    verwandt: ['online-marketing', 'aufgabenfelder-des-web-business-managers', 'kompetenzen'],
    typ: 'wissen',
  },
  {
    slug: 'web-business-management',
    nav: 'Web Business Management',
    teaser: 'Geschäftsentwicklung mit den Mitteln des Internets: Strategie, Website, Abläufe.',
    title: 'Web Business Management: Online-Strategie und Umsetzung | Joe Rahn',
    description: 'Was macht ein Web Business Manager? Joe Rahn entwickelt Online-Strategien, erschließt neue Zielgruppen und optimiert Websites auf Leistung, Bedienbarkeit und Abschlüsse.',
    eyebrow: 'Web Business Management',
    h1: 'Was macht ein Web Business Manager?',
    kurz: 'Ein Web Business Manager entwickelt das Geschäft eines Unternehmens mit den Mitteln des Internets weiter. Er beobachtet Markt und Wettbewerber, entwickelt eine Online-Strategie, erschließt neue Geschäftsfelder und Zielgruppen, verbessert Abläufe und optimiert Websites auf Ladezeit, Bedienbarkeit und Abschlussrate. Ich übernehme diese Rolle als Berater, Coach oder Projektleiter.',
    abschnitte: [
      {
        h: 'Woher das Berufsbild kommt',
        p: [
          'Das Berufsbild entstand Ende der 1990er-Jahre, als das World Wide Web sich weltweit verbreitete und der Online-Handel aufkam. Heute beeinflusst der Online-Auftritt den Erfolg in nahezu jeder Branche, auch bei Vereinen, Verbänden und Behörden. Im Englischen ist für dieselbe Aufgabe auch „Business Development Manager (Web)“ gebräuchlich.',
        ],
      },
      {
        h: 'Was ich für Unternehmen übernehme',
        liste: [
          'Marktbeobachtung und Analyse der Wettbewerber',
          'Online-Strategie mit konkreten Empfehlungen und Reihenfolge der Schritte',
          'Erschließung neuer Geschäftsfelder, Märkte und Zielgruppen über das Internet',
          'Verbesserung von Abläufen zwischen Website, Shop und Warenwirtschaft',
          'Optimierung von Websites auf Ladezeit, Bedienbarkeit und Abschlussrate',
          'Projektleitung für Website-, Shop- und Marketing-Projekte',
        ],
      },
      {
        h: 'Erfahrung aus rund 200 Webprojekten',
        p: [
          'Ich habe Unternehmensseiten für Dienstleister verschiedenster Bereiche betreut und Shops auf Basis von Magento, Shopware und Oxid – mit und ohne Anbindung an Warenwirtschaft, ERP und Fulfillment. Ein Schwerpunkt lag lange auf der Möbelbranche, heute liegt er auf der Heimtierbranche.',
          'Die technische Grundlage dafür: eine Ausbildung zum Informationselektroniker, ein Studium der Nachrichtentechnik an der Fachhochschule (acht Semester) und eine Ausbildung zum Netzwerkspezialisten für Novell, Microsoft und Lotus Notes.',
        ],
      },
    ],
    faq: [
      { q: 'Ist „Web Business Manager“ eine geschützte Bezeichnung?', a: 'Nein. In Deutschland, Österreich und der Schweiz ist die Bezeichnung nicht gesetzlich geschützt. Fragen Sie deshalb nach Ausbildung, Projekten und Referenzen.' },
      { q: 'Für wen lohnt sich ein Web Business Manager?', a: 'Für Unternehmen, bei denen Website, Shop und Marketing bisher nebeneinanderher laufen und niemand das Online-Geschäft als Ganzes verantwortet.' },
      { q: 'Arbeiten Sie fest oder auf Zeit?', a: 'Ich arbeite freiberuflich: projektbezogen, als laufender Berater oder als Interim-Kraft, die eine Stelle für eine begrenzte Zeit ausfüllt.' },
    ],
    verwandt: ['aufgabenfelder-des-web-business-managers', 'online-marketing', 'geo-aeo-beratung'],
    typ: 'leistung',
  },
  {
    slug: 'aufgabenfelder-des-web-business-managers',
    nav: 'Aufgaben im Web Business',
    teaser: 'Online-Strategie, Website-Optimierung, Marketing, Projektleitung, Bericht.',
    title: 'Aufgabenfelder des Web Business Managers | Joe Rahn',
    description: 'Die Aufgabenfelder eines Web Business Managers im Überblick: Online-Strategie, Website-Optimierung, Online-Marketing, Projektleitung und Berichtswesen.',
    eyebrow: 'Berufsbild',
    h1: 'Welche Aufgabenfelder hat ein Web Business Manager?',
    kurz: 'Fünf Felder gehören zum Kern: Online-Strategie, Website-Optimierung, Online-Marketing, Projektleitung und Berichtswesen. Der Web Business Manager erkennt, was Zielgruppen im Netz brauchen, leitet daraus Maßnahmen ab, setzt sie mit Budgetverantwortung um und belegt das Ergebnis mit Zahlen.',
    abschnitte: [
      {
        h: 'Wo Web Business Manager arbeiten',
        p: [
          'Meist sind sie in größeren Unternehmen angestellt, aber auch bei Vereinen, Verbänden und im öffentlichen Dienst – in der Marketing-, Strategie- oder Entwicklungsabteilung oder auf Führungsebene. Andere arbeiten selbstständig oder in Beratungsunternehmen. Die Schwerpunkte hängen von Größe und Ausrichtung des Unternehmens ab.',
        ],
      },
      {
        h: '1. Online-Strategie',
        p: [
          'Unerfüllte und neu entstehende Bedürfnisse der Zielgruppen erkennen, technische Neuerungen beobachten, die Online-Aktivitäten der Wettbewerber auswerten. Daraus entsteht eine Strategie mit konkreten Empfehlungen, wie das eigene Angebot weiterentwickelt wird.',
        ],
      },
      {
        h: '2. Website-Optimierung',
        p: [
          'Websites nach Reichweite, Nutzung, Bedienbarkeit, Ladezeit und Abschlussrate auswerten und gezielt verbessern. Dazu gehören wirtschaftliche Ziele für den Online-Bereich, deren Erreichung geplant und überwacht wird.',
        ],
      },
      {
        h: '3. Online-Marketing',
        p: [
          'Die Marketing-Strategie als Teil der Online-Strategie entwickeln, ihre Umsetzung überwachen und Kennzahlen auswerten – in enger Abstimmung mit den Online-Marketing-Managern.',
        ],
      },
      {
        h: '4. Projektleitung',
        p: ['Website-, Shop- und Marketing-Projekte leiten und das Budget verantworten.'],
      },
      {
        h: '5. Bericht',
        p: ['Ergebnisse so aufbereiten und präsentieren, dass Geschäftsführung und Fachabteilungen damit entscheiden können.'],
      },
    ],
    faq: [
      { q: 'Welche Fähigkeiten braucht ein Web Business Manager?', a: 'Betriebswirtschaftliches Grundwissen, Verständnis für Online-Geschäftsmodelle, technisches Wissen über Web-Anwendungen, sicheren Umgang mit Zahlen und die Fähigkeit, zwischen Fachleuten, Management und Kunden zu vermitteln.' },
      { q: 'Gehört KI-Sichtbarkeit heute dazu?', a: 'Ja. Wer das Online-Geschäft verantwortet, muss wissen, wie Kunden heute suchen. Ein wachsender Teil der Fragen geht an KI-Systeme, deshalb gehört die Sichtbarkeit dort zur Strategie.' },
    ],
    verwandt: ['web-business-management', 'aufgabenfelder-des-online-marketing-manager', 'kompetenzen'],
    typ: 'wissen',
  },
  {
    slug: 'tierernaehrung-verhalten',
    nav: 'Tierernährung & Verhalten',
    teaser: 'Fachwissen zu Ernährung, Darmgesundheit und Verhalten von Hund und Katze.',
    title: 'Tierernährung & Verhalten bei Hund und Katze | Joe Rahn',
    description: 'Joe Rahn ist Tierpsychologe, Diätetiker und Ernährungsberater für Hunde und Katzen. Beratung für Halter, fachliche Prüfung von Inhalten für Marken.',
    eyebrow: 'Tierernährung & Verhalten',
    h1: 'Wobei hilft ein Tierpsychologe und Ernährungsberater für Hunde und Katzen?',
    kurz: 'Ich berate Halter, wenn Fütterung oder Verhalten Fragen aufwerfen, und ich prüfe für Marken und Redaktionen, ob Aussagen über Futter und Tiergesundheit fachlich stimmen. Meine Grundlage sind Ausbildungen in Tierpsychologie, Diätetik und Tierernährungsberatung sowie Fortbildungen zu Mikrobiomforschung, Entgiftungstherapien und Allergiediagnostik. Eine tierärztliche Untersuchung ersetze ich nicht.',
    abschnitte: [
      {
        h: 'Meine Schwerpunkte',
        liste: [
          'Ernährung von Hunden und Katzen: Barf, vegetarische Fütterung, Fertigfutter im Vergleich',
          'Darmgesundheit und Mikrobiom, etwa bei wiederkehrenden Verdauungsproblemen',
          'Zusammenhang zwischen Fütterung und Verhalten',
          'Verhalten von Hunden: Angst, Stress, Unsicherheit',
          'Ethik im Tierschutz und nachhaltige Tierernährung',
        ],
      },
      {
        h: 'Für Halter',
        p: [
          'Viele Entscheidungen am Napf beruhen auf Werbung, nicht auf Wissenschaft. Ich erkläre Zusammenhänge so, dass Sie selbst beurteilen können, was zu Ihrem Tier passt. Ein großer Teil dieses Wissens ist frei zugänglich: im Podcast „Napfgespräche“, den ich gemeinsam mit Sabine Thöne-Groß moderiere, und in meinen Webinaren.',
        ],
      },
      {
        h: 'Für Marken und Redaktionen',
        p: [
          'Aussagen über Futter und Gesundheit sind rechtlich heikel und werden von Suchmaschinen und KI-Systemen besonders streng bewertet. Ich schreibe und prüfe Fachartikel, Blogbeiträge und Podcast-Manuskripte nach einem festen Maßstab: Jede Aussage wird als belegt, plausibel oder unbelegt eingestuft, und Belege stammen aus Primärquellen.',
        ],
      },
      {
        h: 'Vorträge und Webinare',
        p: [
          'Als Dozent gestalte ich Webinare, unter anderem zu Barf und vegetarischer Fütterung im Vergleich, zur Darmgesundheit und zur Embryonalentwicklung bei Hund, Katze und Pferd.',
        ],
      },
    ],
    faq: [
      { q: 'Ersetzt die Beratung den Tierarzt?', a: 'Nein. Bei Krankheitszeichen wie anhaltendem Durchfall, Erbrechen, Gewichtsverlust oder plötzlichen Verhaltensänderungen gehört das Tier zuerst zum Tierarzt. Ich arbeite ergänzend und beratend.' },
      { q: 'Für welche Tierarten beraten Sie?', a: 'Für Hunde und Katzen. In der Verhaltensberatung liegt mein Schwerpunkt beim Hund.' },
      { q: 'Sind Sie an einen Futterhersteller gebunden?', a: 'Ich arbeite beruflich mit Unternehmen der Heimtierbranche zusammen und lege das offen. Wo ein Beitrag im Auftrag entsteht oder ein Partnerlink gesetzt ist, wird das gekennzeichnet.' },
    ],
    verwandt: ['podcasts-journalismus', 'geo-aeo-beratung', 'ueber-mich'],
    typ: 'leistung',
  },
  {
    slug: 'podcasts-journalismus',
    nav: 'Podcasts & Journalismus',
    teaser: 'Napfgespräche und weitere Formate: Recherche, Interviews, Fachartikel.',
    title: 'Podcasts & Journalismus: Napfgespräche und mehr | Joe Rahn',
    description: 'Joe Rahn ist Host der „Napfgespräche“ und weiterer Tier-Podcasts. Er recherchiert, interviewt und schreibt Fachartikel zu Tierhaltung, Ernährung und Gesundheit.',
    eyebrow: 'Podcasts & Journalismus',
    h1: 'Welche Podcasts moderiert Joe Rahn – und wie arbeitet er journalistisch?',
    kurz: 'Ich moderiere mehrere Podcast-Reihen über Tiere, darunter „Napfgespräche“ (mit Sabine Thöne-Groß, über 100 Folgen), „Betreutes Füttern“ und das „Greenologen Petpanel“. Journalismus verstehe ich als Aufklärung: komplexe Zusammenhänge aus Tierhaltung, Ernährung und Gesundheit verständlich machen, Quellen offenlegen, Missstände benennen und Alternativen zeigen.',
    abschnitte: [
      {
        h: 'Die Formate',
        liste: [
          'Napfgespräche: Gespräche über die Ernährung von Hunden und Katzen, gemeinsam mit Sabine Thöne-Groß.',
          'Betreutes Füttern: Fragen aus dem Fütterungsalltag, verständlich beantwortet.',
          'Greenologen Petpanel: Gesprächsrunde zu Nachhaltigkeit in der Heimtierbranche.',
        ],
      },
      {
        h: 'Wie ich recherchiere',
        p: [
          'Ich arbeite mit Primärquellen: Studien, Gesetzestexten, amtlichen Veröffentlichungen. Sekundärquellen dienen als Hinweis, nicht als Beleg. Vor einer Veröffentlichung prüfe ich ein Thema aus mehreren Blickwinkeln – darunter die Sicht der Befürworter, der Kritiker und der Betroffenen – und suche gezielt nach dem, was gegen meine eigene Annahme spricht.',
          'Fehler korrigiere ich sichtbar. Wo ich mit Unternehmen zusammenarbeite, lege ich das offen.',
        ],
      },
      {
        h: 'Für Unternehmen: Podcast als Fachformat',
        p: [
          'Ein Podcast macht Fachwissen hörbar und zeigt, wer dahintersteht. Ich entwickle Formate, bereite Interviews vor, moderiere und produziere. Aus jeder Folge entstehen zusätzlich Texte, die in Suchmaschinen und KI-Antworten gefunden werden – so wirkt eine Aufnahme mehrfach.',
        ],
      },
      {
        h: 'Themenfelder',
        liste: [
          'Ethik im Tierschutz',
          'Nachhaltige Tierernährung und Gesundheit',
          'Kynologie',
          'Darmgesundheit und Mikrobiom',
        ],
      },
    ],
    faq: [
      { q: 'Wo kann ich die Napfgespräche hören?', a: 'Auf napfgespraeche.podigee.io und in den gängigen Podcast-Apps.' },
      { q: 'Kann ich Joe Rahn als Interviewer oder Moderator buchen?', a: 'Ja, für Podcasts, Interviews, Webinare und Gesprächsrunden. Schreiben Sie kurz, worum es geht und wann.' },
      { q: 'Nehmen Sie Themenvorschläge an?', a: 'Gern. Hinweise auf Missstände in Tierhaltung, Futtermittelwerbung oder Tierschutz behandle ich vertraulich.' },
    ],
    verwandt: ['tierernaehrung-verhalten', 'sprecher-voice-over', 'geo-aeo-beratung'],
    typ: 'leistung',
  },
  {
    slug: 'sprecher-voice-over',
    nav: 'Sprecher',
    teaser: 'Erklärvideos, Werbung, Hörbücher, Telefonansagen – aus dem eigenen Studio.',
    title: 'Sprecher & Hörbuchsprecher: Voice-Over aus dem eigenen Studio | Joe Rahn',
    description: 'Joe Rahn spricht Erklärvideos, Dokumentationen, Werbespots, Hörbücher und Telefonansagen: dialektfrei, klar und tief. Aufnahme in Studioqualität.',
    eyebrow: 'Sprecher & Hörbuch',
    h1: 'Für welche Projekte kann ich Joe Rahn als Sprecher buchen?',
    kurz: 'Ich spreche Erklärvideos, Dokumentationen, Werbespots, E-Learnings, Hörbücher, Hörspiele, Telefonansagen und Audioguides – mit dialektfreier, klarer, tiefer Stimme. Aufgenommen wird im eigenen Studio. Sie erhalten eine fertige Audiodatei einschließlich der Nutzungsrechte, auf Wunsch mit Musik unterlegt.',
    abschnitte: [
      {
        h: 'Was ich vertone',
        liste: [
          'Erklärvideos, Produkt- und Imagefilme',
          'Dokumentationen, Reportagen und Kommentare',
          'Radio-, TV- und Kinospots',
          'E-Learnings und Präsentationen',
          'Hörbücher und Hörspiele',
          'Podcasts: Intros, Trailer, Moderation',
          'Telefonansagen und Warteschleifen',
          'Audioguides für Museen, Städte und Apps',
        ],
      },
      {
        h: 'Ablauf',
        p: [
          'Sie schicken das Manuskript und sagen, wofür die Aufnahme gedacht ist. Ich nehme in der Regel noch am selben Tag auf. Änderungswünsche setze ich in Korrekturschleifen um, bis die Aufnahme passt. Auf Wunsch synchronisiere ich den Ton zum Video und unterlege ihn mit lizenzfreier Musik, sodass die Datei sofort einsetzbar ist.',
        ],
      },
      {
        h: 'Hörbuch und Erzählung',
        p: [
          'Als Hörbuchsprecher mit erzählerischer Ausbildung lese ich Sachbücher und erzählende Texte ein und übernehme die Produktion bis zur fertigen Datei.',
        ],
      },
    ],
    faq: [
      { q: 'Sind die Nutzungsrechte im Preis enthalten?', a: 'Ja. Die Veröffentlichungs- und Nutzungsrechte für den vereinbarten Zweck sind enthalten. Den Umfang halten wir im Angebot fest.' },
      { q: 'Wie schnell bekomme ich die Aufnahme?', a: 'Kurze Texte nehme ich in der Regel noch am selben Tag auf. Bei Hörbüchern und längeren Produktionen vereinbaren wir einen Zeitplan.' },
      { q: 'Kann ich vorher eine Hörprobe bekommen?', a: 'Ja. Schicken Sie mir einen kurzen Ausschnitt Ihres Textes, dann erhalten Sie eine Probe in der gewünschten Sprechweise.' },
    ],
    verwandt: ['podcasts-journalismus', 'ueber-mich', 'kompetenzen'],
    typ: 'leistung',
  },
  {
    slug: 'kompetenzen',
    nav: 'Kompetenzen',
    teaser: 'Fachwissen, Werkzeuge, Sprachen und Arbeitsweise im Überblick.',
    title: 'Kompetenzen von Joe Rahn: Online, Tierernährung, Stimme',
    description: 'Die Kompetenzen von Joe Rahn im Überblick: Online-Strategie und KI-Sichtbarkeit, Tierernährung und Verhalten, Journalismus, Sprechen, Lehre.',
    eyebrow: 'Kompetenzen',
    h1: 'Welche Kompetenzen bringt Joe Rahn mit?',
    kurz: 'Ich verbinde vier Felder: Online-Geschäft und Marketing, Fachwissen über Ernährung und Verhalten von Hunden und Katzen, journalistisches Arbeiten und die Arbeit als Sprecher. Dazu kommen betriebswirtschaftliches Grundwissen, technisches Verständnis für Web-Anwendungen und Erfahrung in der Lehre.',
    abschnitte: [
      {
        h: 'Online-Geschäft und Marketing',
        liste: [
          'Verständnis für Online-Geschäftsmodelle im B2B- und B2C-Bereich und für die Abläufe im Online-Handel',
          'Technisches Wissen zur Entwicklung von Web-Anwendungen',
          'Suchmaschinenoptimierung, Sichtbarkeit in KI-Antworten (GEO/AEO), strukturierte Daten',
          'Sicherer Umgang mit Analyse-Werkzeugen, Auswertung und Präsentation von Zahlen',
          'Budget- und Kampagnenverantwortung, Projektleitung',
          'Einordnung der Online-Maßnahmen in die gesamte Marketingstrategie',
        ],
      },
      {
        h: 'Tierernährung und Verhalten',
        liste: [
          'Ausbildung in Tierpsychologie, Diätetik und Tierernährungsberatung',
          'Fortbildungen in Mikrobiomforschung, Entgiftungstherapien und Allergiediagnostik',
          'Hundeverhaltenstherapie',
        ],
      },
      {
        h: 'Journalismus, Stimme, Lehre',
        liste: [
          'Fachartikel, Blogbeiträge und Podcasts mit offengelegten Quellen',
          'Moderation, Interviewführung, Hörbuch- und Werbesprecher',
          'Dozent und Webinargestalter',
        ],
      },
      {
        h: 'Branchenkenntnis',
        p: [
          'Aus den Webprojekten kenne ich mehrere Branchen von innen. Lange lag ein Schwerpunkt auf der Möbelbranche. Heute arbeite ich vor allem für die Heimtierbranche, in der ich zugleich fachlich ausgebildet bin.',
        ],
      },
      {
        h: 'Arbeitsweise',
        p: [
          'Ich arbeite selbstständig, analytisch und ausdauernd und vermittle zwischen Fachleuten, Management und Kunden. Das Internet verändert sich ständig – zuletzt durch die KI-Suche. Neues prüfe ich früh und übernehme, was sich bewährt.',
        ],
      },
      {
        h: 'Sprachen',
        liste: ['Deutsch: Muttersprache', 'Englisch: fließend in Wort und Schrift'],
      },
    ],
    faq: [
      { q: 'Wie hängen Online-Marketing und Tierernährung bei Ihnen zusammen?', a: 'In der Heimtierbranche braucht gute Kommunikation beides: Wer über Futter und Gesundheit schreibt, muss das Fach verstehen und wissen, wie Inhalte gefunden werden. Ich bringe beide Ausbildungen mit.' },
      { q: 'Wo finde ich Ihren Werdegang?', a: 'Auf der Seite „Über mich“ stehen Ausbildung, Stationen und die heutigen Tätigkeiten.' },
    ],
    verwandt: ['ueber-mich', 'geo-aeo-beratung', 'online-marketing'],
    typ: 'wissen',
  },
  {
    slug: 'ueber-mich',
    nav: 'Über mich',
    teaser: 'Werdegang, Ausbildung und heutige Tätigkeiten von Joe Rahn.',
    title: 'Über Joe Rahn: Werdegang, Ausbildung, Tätigkeiten',
    description: 'Joe Rahn (Joachim Rahn) aus Hesel in Ostfriesland: GEO/AEO-Stratege, Journalist, Podcaster, Tierpsychologe, Diätetiker und Sprecher. Werdegang und Ausbildung.',
    eyebrow: 'Über mich',
    h1: 'Wer ist Joe Rahn?',
    kurz: 'Joe Rahn (bürgerlich Joachim Rahn) ist GEO/AEO-Stratege, Journalist und Podcaster aus Hesel in Ostfriesland. Er ist Geschäftsführer der Pet & VoiceWorker UG (haftungsbeschränkt), führt die Agentur Pawthority für Heimtiermarken im deutschsprachigen Raum, moderiert den Podcast „Napfgespräche“ und arbeitet als Sprecher. Er ist ausgebildeter Tierpsychologe, Diätetiker und Ernährungsberater für Hunde und Katzen.',
    abschnitte: [
      {
        h: 'Was ich heute mache',
        liste: [
          'GEO/AEO-Beratung: Marken in Suchmaschinen und KI-Antworten sichtbar machen',
          'Fachjournalismus und Podcasts zu Tierhaltung, Ernährung und Gesundheit',
          'Beratung zu Ernährung und Verhalten von Hunden und Katzen',
          'Sprecher für Hörbücher, Erklärvideos und Werbung',
          'Dozent und Webinargestalter',
        ],
      },
      {
        h: 'Wie ich arbeite',
        p: [
          'Ich sehe mich als Brücke zwischen Forschung und Alltag. Viele Tierhalter entscheiden auf der Grundlage von Werbung. Mein Ziel ist, komplexe Zusammenhänge einfach und glaubwürdig zu erklären, Missstände sichtbar zu machen und Alternativen zu zeigen, die Tier, Mensch und Umwelt gleichermaßen dienen.',
        ],
      },
      {
        h: 'Ausbildung und Qualifikationen',
        liste: [
          'Ausbildung zum Informationselektroniker',
          'Studium der Nachrichtentechnik an der Fachhochschule (acht Semester)',
          'Ausbildung zum Netzwerkspezialisten für Novell, Microsoft und Lotus Notes',
          'Studium Web Business Management, Online-Marketing-Management und Social-Media-Management',
          'Weiterbildungen im Business Coaching',
          'Ausbildung in Tierpsychologie, Diätetik und Tierernährungsberatung; Hundeverhaltenstherapeut',
          'Fortbildungen in Mikrobiomforschung, Entgiftungstherapien und Allergiediagnostik',
          'Erzählerische Ausbildung als Sprecher',
        ],
      },
      {
        h: 'Stationen',
        liste: [
          'Aufbau von Unternehmen in IT-Weiterbildung und Beratung',
          'Rund 200 Webprojekte, von Unternehmensseiten bis zu Shopsystemen',
          'Dozent für Online-Marketing, Suchmaschinenoptimierung und Social-Media-Management',
          'Journalistische Arbeit für Online-Magazine, Radio und Fernsehen',
          'Host mehrerer Podcast-Reihen, darunter „Napfgespräche“, „Betreutes Füttern“ und „Greenologen Petpanel“',
        ],
      },
      {
        h: 'Warum Hunde',
        p: [
          'Seit ich denken kann, interessiere ich mich für Wölfe und damit für Hunde. Aus diesem Interesse wurde ein zweiter Beruf: Ich habe mich in Tierpsychologie und Ernährung ausbilden lassen und berate seitdem Halter. Dass ich heute für die Heimtierbranche arbeite, ist kein Zufall, sondern die Verbindung meiner beiden Berufe.',
        ],
      },
    ],
    faq: [
      { q: 'Wo ist Joe Rahn ansässig?', a: 'In Hesel im Landkreis Leer, Ostfriesland. Er arbeitet für Auftraggeber im gesamten deutschsprachigen Raum, in der Regel online.' },
      { q: 'Wie erreiche ich Joe Rahn?', a: 'Per E-Mail an mail@joerahn.com oder telefonisch unter 04946 899 855 5.' },
      { q: 'Was ist die Pet & VoiceWorker UG?', a: 'Das Unternehmen, über das Joe Rahn seine Leistungen anbietet. Er ist Geschäftsführer. Die Gesellschaft ist im Handelsregister des Amtsgerichts Leer eingetragen.' },
    ],
    verwandt: ['kompetenzen', 'geo-aeo-beratung', 'podcasts-journalismus'],
    typ: 'person',
  },
  {
    slug: 'ok-google-wie-veraendert-voice-search-die-suchmaschinenoptimierung',
    nav: 'Von Voice Search zur KI-Antwort',
    teaser: 'Was aus der Sprachsuche wurde – und was Websites daraus lernen können.',
    title: 'Von „Ok Google“ zur KI-Antwort: Was Voice Search verändert hat | Joe Rahn',
    description: 'Die Sprachsuche hat SEO auf ganze Fragen ausgerichtet. Heute beantworten KI-Systeme diese Fragen. Was 2017 galt, was geblieben ist und was neu dazukommt.',
    eyebrow: 'Blog',
    h1: 'Wie hat Voice Search die Suchmaschinenoptimierung verändert?',
    kurz: 'Die Sprachsuche hat die Optimierung von einzelnen Suchwörtern auf ganze Fragen verschoben. Wer spricht, fragt in Sätzen und erwartet genau eine Antwort. Dieselbe Logik gilt heute für KI-Systeme wie ChatGPT oder Gemini. Was damals half – klare Antworten, strukturierte Daten, gepflegte Unternehmensangaben, schnelle mobile Seiten –, ist heute die Grundlage, um in KI-Antworten vorzukommen.',
    abschnitte: [
      {
        h: 'Warum dieser Beitrag neu geschrieben wurde',
        p: [
          'Die erste Fassung erschien im November 2017. Damals ging es um Sprachassistenten auf dem Handy und um die Frage, wie man in der hervorgehobenen Antwort von Google landet. Die Technik hat sich seitdem stark verändert, die Grundidee nicht. Deshalb steht hier der Stand von Dezember 2026.',
        ],
      },
      {
        h: 'Was gleich geblieben ist',
        liste: [
          'Menschen stellen ganze Fragen. Seiten, die eine Frage als Überschrift tragen und sie in den ersten Sätzen beantworten, werden bevorzugt herangezogen.',
          'Es gibt nur wenige Plätze. Eine Sprachantwort nennt eine Quelle, eine KI-Antwort wenige. Platz zwei zählt kaum.',
          'Strukturierte Daten nach Schema.org helfen Maschinen, Angaben richtig zuzuordnen.',
          'Lokale Angaben müssen stimmen: Name, Adresse, Öffnungszeiten – auf der Website und im Google-Unternehmensprofil (früher Google My Business).',
          'Die Seite muss auf dem Handy schnell laden und gut lesbar sein.',
        ],
      },
      {
        h: 'Was neu dazugekommen ist',
        liste: [
          'KI-Systeme fassen mehrere Quellen zusammen. Entscheidend ist, ob eine Aussage belegt ist und wem sie zugeordnet werden kann.',
          'Die Person hinter dem Inhalt zählt: Wer schreibt, mit welcher Ausbildung und Erfahrung?',
          'Nennungen außerhalb der eigenen Website – in Fachmedien, Verzeichnissen, Podcasts – prägen mit, was ein Modell über eine Marke „weiß“.',
          'Erfolg lässt sich nicht mehr nur an Klicks messen. Man muss prüfen, ob und wie die Marke in Antworten genannt wird.',
        ],
      },
      {
        h: 'Was Sie jetzt tun können',
        liste: [
          'Die zehn häufigsten Kundenfragen sammeln und je Frage eine Seite mit klarer Antwort schreiben.',
          'Unternehmensangaben überall vereinheitlichen.',
          'Autorinnen und Autoren mit Qualifikation benennen.',
          'Aussagen mit Quellen belegen und das Datum des Standes angeben.',
        ],
      },
    ],
    faq: [
      { q: 'Ist Voice Search noch wichtig?', a: 'Als eigenes Thema weniger. Die Sprachsuche ist in der allgemeinen Entwicklung zu Antwortsystemen aufgegangen. Wer für Fragen optimiert, deckt beides ab.' },
      { q: 'Reicht klassische SEO noch aus?', a: 'Sie bleibt die Grundlage, reicht aber allein nicht mehr. Hinzu kommen eindeutige Angaben zu Unternehmen und Personen sowie belegte, zitierbare Inhalte.' },
    ],
    verwandt: ['geo-aeo-beratung', 'online-marketing', 'ressourcen-und-personalbedarf-hindern-viele-unternehmen-an-social-media'],
    typ: 'blog',
    datum: '2017-11-10',
  },
  {
    slug: 'ressourcen-und-personalbedarf-hindern-viele-unternehmen-an-social-media',
    nav: 'Social Media: Wer soll das machen?',
    teaser: 'Warum Social Media in Unternehmen am Personal scheitert – und was hilft.',
    title: 'Social Media im Unternehmen: Woran es am häufigsten scheitert | Joe Rahn',
    description: 'Nicht die Technik, sondern Zeit und Personal bremsen Social Media in Unternehmen. Wie Sie mit wenig Aufwand verlässlich präsent bleiben.',
    eyebrow: 'Blog',
    h1: 'Warum scheitert Social Media in vielen Unternehmen am Personal?',
    kurz: 'Social Media scheitert selten an der Technik, sondern daran, dass niemand dauerhaft Zeit dafür hat. Schon 2016 nannte eine Umfrage des Digitalverbands Bitkom den personellen Aufwand als größte Hürde. Daran hat sich wenig geändert. Die Lösung ist kein zusätzlicher Kanal, sondern ein kleiner, fester Ablauf: wenige Kanäle, klare Zuständigkeit, wiederverwendbare Inhalte.',
    abschnitte: [
      {
        h: 'Der Ausgangspunkt',
        p: [
          'Die erste Fassung dieses Beitrags vom Juni 2016 gab einen Bericht der Zeitschrift absatzwirtschaft über eine Bitkom-Umfrage wieder. Danach nutzten damals 73 Prozent der befragten Unternehmen Social Media, der personelle Aufwand galt als größte Hürde, und 39 Prozent der aktiven Unternehmen hatten bereits negative Erfahrungen in der Kommunikation nach außen gemacht. Die Zahlen sind von damals und nicht auf heute übertragbar. Das Grundproblem begegnet mir in der Beratung aber unverändert.',
        ],
      },
      {
        h: 'Warum es am Personal hängt',
        liste: [
          'Social Media läuft „nebenbei“ und verliert gegen das Tagesgeschäft.',
          'Es gibt keine feste Zuständigkeit und keine Vertretung.',
          'Jeder Beitrag wird neu erfunden, statt vorhandene Inhalte zu nutzen.',
          'Kritik und Fragen bleiben liegen, weil niemand antworten darf.',
        ],
      },
      {
        h: 'Was mit wenig Aufwand hilft',
        liste: [
          'Ein oder zwei Kanäle wählen, auf denen Ihre Kunden wirklich sind.',
          'Eine Person benennen, eine zweite als Vertretung.',
          'Aus einem größeren Inhalt mehrere kleine machen: Aus einem Fachartikel oder einer Podcast-Folge entstehen Beiträge für mehrere Wochen.',
          'Einmal im Monat planen statt täglich überlegen.',
          'Regeln für Antworten festlegen: Wer darf was sagen, und bis wann?',
        ],
      },
      {
        h: 'Was sich seit 2016 verändert hat',
        p: [
          'Werkzeuge mit künstlicher Intelligenz nehmen heute Routinearbeit ab, etwa beim Entwerfen und Anpassen von Texten. Die Verantwortung für Inhalt und Ton bleibt beim Menschen. Hinzu kommt: Was ein Unternehmen öffentlich sagt, fließt in das Bild ein, das KI-Systeme von der Marke wiedergeben. Verlässliche, sachliche Beiträge zahlen sich deshalb doppelt aus.',
        ],
      },
    ],
    faq: [
      { q: 'Wie viel Zeit braucht Social Media mindestens?', a: 'Das hängt von Kanal und Ziel ab. Wichtiger als die Stundenzahl ist Regelmäßigkeit: lieber ein Beitrag pro Woche über Monate als zehn Beiträge in einer Woche und dann Stille.' },
      { q: 'Sollte man Social Media auslagern?', a: 'Planung und Aufbereitung lassen sich gut auslagern. Das Fachwissen und die Antworten auf Kundenfragen sollten aus dem Unternehmen kommen.' },
    ],
    verwandt: ['online-marketing', 'aufgabenfelder-des-online-marketing-manager', 'ok-google-wie-veraendert-voice-search-die-suchmaschinenoptimierung'],
    typ: 'blog',
    datum: '2016-06-21',
    quellen: [
      { t: 'absatzwirtschaft: Ressourcen- und Personalbedarf hindern viele Unternehmen an Social Media', url: 'http://www.absatzwirtschaft.de/ressourcen-und-personalbedarf-hindern-viele-unternehmen-an-social-media-110637/' },
    ],
  },
];

export const seiteNach = (slug: string) => {
  const s = seiten.find((x) => x.slug === slug);
  if (!s) throw new Error(`Seite nicht gefunden: ${slug}`);
  return s;
};

export const blog = seiten.filter((s) => s.typ === 'blog').sort((a, b) => (b.datum ?? '').localeCompare(a.datum ?? ''));
