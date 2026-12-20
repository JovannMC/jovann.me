declare module 'virtual:published-posts' {
	export const postModules: Record<string, () => Promise<Record<string, unknown>>>;
	export const publishedSlugs: string[];
}
