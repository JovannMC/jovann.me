import type { Component } from 'svelte';
import { postModules } from 'virtual:published-posts';

export interface PostMetadata {
	title: string;
	date: string;
	description?: string;
	published?: boolean;
}

export interface Post extends PostMetadata {
	slug: string;
	component: Component;
}

function parseMetadata(value: unknown): PostMetadata {
	const metadata = typeof value === 'object' && value !== null ? (value as Record<string, unknown>) : {};
	return {
		title: typeof metadata.title === 'string' ? metadata.title : '',
		date: typeof metadata.date === 'string' ? metadata.date : '',
		description: typeof metadata.description === 'string' ? metadata.description : undefined,
		published: typeof metadata.published === 'boolean' ? metadata.published : undefined
	};
}

function toPost(slug: string, mod: Record<string, unknown>): Post {
	return {
		slug,
		...parseMetadata(mod.metadata),
		component: mod.default as Component
	};
}

function getTimestamp(date: string): number {
	const time = Date.parse(date);
	return Number.isNaN(time) ? 0 : time;
}

export async function getPosts(): Promise<Post[]> {
	const posts: Post[] = [];

	for (const path in postModules) {
		const mod = (await postModules[path]()) as Record<string, unknown>;
		const slug = path.split('/').pop()?.replace('.md', '') ?? '';
		posts.push(toPost(slug, mod));
	}

	return posts.sort((a, b) => getTimestamp(b.date) - getTimestamp(a.date));
}

export async function getPost(slug: string): Promise<Post | null> {
	const path = `/src/posts/${slug}.md`;
	const loader = postModules[path];
	if (!loader) return null;

	try {
		const mod = (await loader()) as Record<string, unknown>;
		return toPost(slug, mod);
	} catch (err) {
		console.error(`error loading post "${slug}":`, err);
		return null;
	}
}

export function formatCount(count: number | null | undefined): string {
	return typeof count === 'number' ? count.toLocaleString() : '—';
}
