import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const localizedSummary = z.object({
	title: z.string(),
	description: z.string().optional(),
});

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			translations: z.object({
				eu: localizedSummary.optional(),
				en: localizedSummary.optional(),
			}).optional(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			articleType: z.enum(['guides', 'interests']).default('guides'),
			heroImage: z.optional(image()),
		}),
});

const blogTranslations = defineCollection({
	loader: glob({ base: './src/content/blog-translations', pattern: '**/*.mdx' }),
	schema: z.object({}),
});

export const collections = { blog, blogTranslations };
