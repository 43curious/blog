// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://castro.eus',
	i18n: { defaultLocale: 'eu', locales: ['eu', 'es'] },
	prefetch: true,
	experimental: { clientPrerender: true },
	// Let the small static pages paint without a separate stylesheet request.
	build: { inlineStylesheets: 'always' },
	integrations: [
		mdx(),
		sitemap({
			// Both locales share the article body, so only list the original post URLs.
			filter: (url) => !new URL(url).pathname.startsWith('/es/blog/'),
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
