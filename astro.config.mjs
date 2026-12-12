import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const isPreviewDirectory = process.env.PRODUCTION_LAUNCH !== 'true';

export default defineConfig({
  site: 'https://divorcewalk.com',
  integrations: [
    sitemap({
      // Exclude preview sample directory routes from the sitemap until live verified roster is loaded
      filter: (page) =>
        isPreviewDirectory ? !page.includes('/divorce-lawyers/') : true,
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  trailingSlash: 'always',
});
