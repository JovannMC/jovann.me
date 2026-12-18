import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { anchors } from '@mdsvex/plugin-anchors';
import adapter from '@sveltejs/adapter-node';
import { mdsvex } from 'mdsvex';
import { createHighlighter } from 'shiki';
import { defineConfig } from 'vite';

const highlighter = await createHighlighter({
	themes: ['github-dark'],
	langs: ['typescript', 'python', 'bash', 'text', 'diff', 'json', 'html', 'css']
});

const shikiHighlighter = (code: string, { lang, inline }: { lang: string; inline: boolean }) => {
	if (inline) return null;
	return highlighter.codeToHtml(code, {
		lang: lang || 'text',
		theme: 'github-dark'
	});
};

export default defineConfig({
	plugins: [
		tailwindcss(),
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
