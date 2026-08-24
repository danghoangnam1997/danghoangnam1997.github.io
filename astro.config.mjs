import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://danghoangnam1997.github.io',
  vite: {
    plugins: [tailwindcss()],
  },
});
