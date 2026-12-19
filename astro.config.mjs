// @ts-check
import { defineConfig } from 'astro/config';

// Served from GitHub Pages as a project site:
// https://dean-clegg.github.io/akashic-records-of-the-endless-feast/
export default defineConfig({
  site: 'https://dean-clegg.github.io',
  base: '/akashic-records-of-the-endless-feast',
  trailingSlash: 'ignore',
});
