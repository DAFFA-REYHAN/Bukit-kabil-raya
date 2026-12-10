// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// TODO: ganti dengan domain resmi saat website tayang.
export default defineConfig({
  site: 'https://bukitkabilraya.co.id',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [sitemap()],
});
