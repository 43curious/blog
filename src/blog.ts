import { type CollectionEntry, getCollection } from 'astro:content';
import type { Locale } from './i18n';

export interface BlogPostProps {
	post: CollectionEntry<'blog'>;
	translations: Record<'eu' | 'en', CollectionEntry<'blogTranslations'> | undefined>;
}

export async function getBlogStaticPaths(locale: Locale) {
	const [posts, translations] = await Promise.all([getCollection('blog'), getCollection('blogTranslations')]);
	const translationsById = new Map(translations.map((entry) => [entry.id, entry]));

	return posts.flatMap((post) => {
		const eu = translationsById.get(`eu/${post.id}`);
		const en = translationsById.get(`en/${post.id}`);
		if (locale === 'en' && !en) return [];

		const props: BlogPostProps = { post, translations: { eu, en } };
		return [{ params: { slug: post.id }, props }];
	});
}

export function getPostSummary(post: CollectionEntry<'blog'>, locale: Locale) {
	const translation = locale === 'es' ? undefined : post.data.translations?.[locale];
	return {
		title: translation?.title ?? post.data.title,
		titleLang: translation?.title === undefined ? 'es' : locale,
		description: translation?.description ?? post.data.description,
		descriptionLang: translation?.description === undefined ? 'es' : locale,
	};
}
