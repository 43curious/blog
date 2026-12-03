// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://castro.eus',
	i18n: { defaultLocale: 'es', locales: ['es', 'eu'] },
	prefetch: true,
	experimental: { clientPrerender: true },
	// Let the small static pages paint without a separate stylesheet request.
	build: { inlineStylesheets: 'always' },
	integrations: [
		mdx(),
		sitemap({
			// Basque post views use the original Spanish article as their canonical URL.
			filter: (url) => !new URL(url).pathname.startsWith('/eu/blog/'),
		}),
	],
	markdown: {
		shikiConfig: {
			theme: 'github-light',
		},
	},
	vite: {
		plugins: [tailwindcss()],
	},
});
