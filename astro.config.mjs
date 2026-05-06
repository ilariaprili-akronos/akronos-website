import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.akronos.it',
  integrations: [sitemap()],
  output: 'static',
  build: {
    inlineStylesheets: 'never'
  }
});
