import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // TODO: Replace with Gabriella's actual domain once purchased (e.g. https://wellwithgabriella.com)
  site: 'https://wellwithgabriella.com',
  output: 'static',
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'zh-HK',
        locales: {
          'zh-HK': 'zh-HK',
          en: 'en',
        },
      },
    }),
  ],
  i18n: {
    defaultLocale: 'zh-HK',
    locales: ['zh-HK', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
