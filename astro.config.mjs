// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
    site: 'https://workspacelab.co',
    output: 'static',
    integrations: [sitemap(), mdx()],
    markdown: {
      shikiConfig: { theme: 'github-light' }
    }
  });