import { type CollectionEntry, getCollection } from 'astro:content';
import type { Locale } from './i18n';

export async function getBlogStaticPaths() {
	const posts = await getCollection('blog');
	return posts.map((post) => ({
		params: { slug: post.id },
		props: { post },
	}));
}

export function getPostSummary(post: CollectionEntry<'blog'>, locale: Locale) {
	const translation = locale === 'eu' ? post.data.translations?.eu : undefined;
	return {
		title: translation?.title ?? post.data.title,
		titleLang: translation?.title === undefined ? 'es' : locale,
		description: translation?.description ?? post.data.description,
		descriptionLang: translation?.description === undefined ? 'es' : locale,
	};
}
