import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { anchors } from '@mdsvex/plugin-anchors';
import adapter from '@sveltejs/adapter-node';
import { mdsvex } from 'mdsvex';
import { createHighlighter } from 'shiki';
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';

const highlighter = await createHighlighter({
	themes: ['github-dark'],
	langs: ['typescript', 'python', 'bash', 'text', 'diff', 'json', 'html', 'css']
});

const shikiHighlighter = (code: string, { lang, inline }: { lang: string; inline: boolean }) => {
	if (inline) return null;
	return highlighter.codeToHtml(code, {
		lang: lang || 'text',
		theme: 'github-dark',
		tabindex: false
	});
};

const postsDir = path.resolve(import.meta.dirname, 'src/posts');

function getPublishedPosts(): string[] {
	return fs
		.readdirSync(postsDir)
		.filter((file) => file.endsWith('.md'))
		.filter((file) => {
			const content = fs.readFileSync(path.join(postsDir, file), 'utf8');
			const frontmatter = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
			if (!frontmatter) return true;
			return !/^\s*published\s*:\s*(false|['"]false['"])\s*$/m.test(frontmatter[1]);
		})
		.map((file) => `/src/posts/${file}`);
}

function publishedPostsPlugin(): Plugin {
	const virtualId = 'virtual:published-posts';
	const resolvedId = `\0${virtualId}`;

	return {
		name: 'published-posts',
		resolveId(id) {
			if (id === virtualId) return resolvedId;
		},
		load(id) {
			if (id !== resolvedId) return;
			const posts = getPublishedPosts();
			const slugs = posts.map((post) => path.basename(post, '.md'));
			return `export const postModules = import.meta.glob(${JSON.stringify(posts)});
export const publishedSlugs = ${JSON.stringify(slugs)};`;
		},
		configureServer(server) {
			server.watcher.on('change', (file) => {
				if (path.dirname(path.resolve(file)) !== postsDir || !file.endsWith('.md')) return;
				const mod = server.moduleGraph.getModuleById(resolvedId);
				if (mod) server.moduleGraph.invalidateModule(mod);
			});
		}
	};
}

export default defineConfig({
	plugins: [
		tailwindcss(),
		publishedPostsPlugin(),
		mdsvex({
			extensions: ['.md'],
			heading_ids: true,
			plugins: [anchors({ position: 'wrap' })],
			highlight: shikiHighlighter
		}),
		sveltekit({
			adapter: adapter(),
			preprocess: [vitePreprocess()]
		})
	]
});
