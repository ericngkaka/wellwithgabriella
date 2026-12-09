import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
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
