import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// "site" ist die Live-Adresse. Sie wird für Sitemap, Canonical-Links und die
// strukturierten Daten gebraucht.
export default defineConfig({
  site: 'https://www.joerahn.com',
  build: { inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/impressum') && !page.includes('/datenschutz') && !page.includes('/404'),
    }),
  ],
});
