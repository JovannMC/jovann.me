/* eslint-disable @typescript-eslint/no-explicit-any */
import { postModules } from 'virtual:published-posts';

export async function getPosts() {
	const posts: any[] = [];

	for (const path in postModules) {
		const mod = (await postModules[path]()) as Record<string, unknown>;
		const slug = path.split('/').pop()?.replace('.md', '');
		const metadata = (mod.metadata || {}) as Record<string, unknown>;

		posts.push({
			slug,
			...metadata,
			component: mod.default
		});
	}

	return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getPost(slug: string) {
	const path = `/src/posts/${slug}.md`;
	const loader = postModules[path];
	if (!loader) return null;

	try {
		const post = (await loader()) as Record<string, any>;
		return {
			slug,
			...(post.metadata || {}),
			component: post.default
		};
	} catch {
		return null;
	}
}

export function formatCount(count: number | null | undefined): string {
	return typeof count === 'number' ? count.toLocaleString() : '—';
}
