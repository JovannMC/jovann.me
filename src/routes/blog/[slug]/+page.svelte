<script lang="ts">
	import Container from '#lib/components/Container.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { formatCount } from '#lib/utils/posts.ts';
	import { onDestroy, onMount, tick } from 'svelte';

	let { data } = $props();
	let viewCount = $state<number | null>(null);

	interface LightboxInstance {
		destroy(): void;
	}
	let lightbox: LightboxInstance | null = null;

	function getClientId(): string {
		// this can be spoofed, but i only really want to prevent simple refresh spamming
		// or spammed curl requests (w/ the client id requirement)
		const key = 'blog_client_id';
		let clientId = localStorage.getItem(key);
		if (!clientId) {
			clientId = crypto.randomUUID();
			localStorage.setItem(key, clientId);
		}
		return clientId;
	}

	async function initLightbox() {
		const [{ default: GLightbox }] = await Promise.all([
			import('glightbox'),
			import('glightbox/dist/css/glightbox.min.css')
		]);

		// add lightbox + alt text captions to images
		await tick();
		const articleEl = document.querySelector('article.prose');
		if (!articleEl) return;

		const imgs = Array.from(articleEl.querySelectorAll('img')) as HTMLImageElement[];
		imgs.forEach((img) => {
			if (img.closest('figure')) return; // already wrapped
			const parent = img.parentElement;
			const alt = img.getAttribute('alt') || '';

			// wrap image in lightbox anchor
			const lightboxLink = document.createElement('a');
			lightboxLink.href = img.src;
			lightboxLink.className = 'glightbox';
			lightboxLink.setAttribute('data-glightbox', `title: ${alt}`);
			img.parentNode?.insertBefore(lightboxLink, img);
			lightboxLink.appendChild(img);

			// caption
			const nodeToWrap = parent && parent.tagName.toLowerCase() === 'a' ? parent : lightboxLink;
			const figure = document.createElement('figure');
			figure.className = 'prose-image-figure';
			const caption = document.createElement('figcaption');
			caption.className = 'prose-image-caption';
			caption.textContent = alt;
			nodeToWrap.parentNode?.insertBefore(figure, nodeToWrap);
			figure.appendChild(nodeToWrap);
			if (alt) figure.appendChild(caption);
		});

		lightbox = GLightbox({
			touchNavigation: true,
			loop: true,
			zoomable: false,
			draggable: false,
			selector: '.glightbox',
			skin: 'dark',
			openEffect: 'fade',
			closeEffect: 'fade',
			slideEffect: 'fade',
			moreLength: 0
		});
	}

	async function loadViewCount() {
		try {
			const res = await fetch(`/api/views/${encodeURIComponent(data.post.slug)}`);
			if (!res.ok) return;
			const { count } = await res.json();
			if (typeof count === 'number' && viewCount === null) viewCount = count;
		} catch (err) {
			console.error(`error fetching view count: ${err}`);
		}
	}

	async function trackView() {
		// only count view after a short delay to filter out bounces
		await new Promise((resolve) => setTimeout(resolve, 2500));

		try {
			const clientId = getClientId();
			const res = await fetch(`/api/views/${encodeURIComponent(data.post.slug)}`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ clientId })
			});
			if (!res.ok) return;
			const { count } = await res.json();
			if (typeof count === 'number') viewCount = count;
		} catch (err) {
			console.error(`error incrementing view count: ${err}`);
		}
	}

	onMount(() => {
		initLightbox();
		loadViewCount();
		trackView();
	});

	onDestroy(() => {
		if (lightbox) {
			lightbox.destroy();
			lightbox = null;
		}
	});
</script>

<Seo
	title={data.post.title}
	description={data.post.description || `JovannMC's Blog - ${data.post.title}`}
	keywords={`JovannMC, blog, ${data.post.title}`}
	jsonLd={{
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		headline: data.post.title,
		description: data.post.description || `JovannMC's Blog - ${data.post.title}`,
		url: `https://jovann.me/blog/${data.post.slug}`,
		datePublished: data.post.date,
		author: {
			'@type': 'Person',
			name: 'JovannMC',
			url: 'https://jovann.me'
		},
		publisher: {
			'@type': 'Person',
			name: 'JovannMC',
			url: 'https://jovann.me'
		},
		mainEntityOfPage: {
			'@type': 'WebPage',
			'@id': `https://jovann.me/blog/${data.post.slug}`
		}
	}}
/>

<Container>
	<div class="flex flex-col gap-8">
		<a href="/blog" class="text-surface-50 hover:text-surface-100 transition-colors">← Back to Blog</a>
		<div class="flex flex-col gap-3">
			<h2 class="text-3xl font-bold md:text-4xl">{data.post.title}</h2>
			{#if data.post.description}
				<p class="text-surface-50 text-lg">{data.post.description}</p>
			{/if}
			<div class="text-surface-100 mt-2 flex flex-wrap items-center justify-between text-sm">
				{#if data.post.date}
					<p>{new Date(data.post.date).toLocaleDateString()}</p>
				{/if}
				<p>Views: {formatCount(viewCount)}</p>
			</div>
		</div>

		<article class="prose bg-surface-900 border-surface-300 -mx-4 rounded-lg border-2 p-4 md:mx-0 md:p-6">
			<data.post.component />
		</article>
	</div>
</Container>

<style>
	.prose {
		color: white;
	}

	.prose :global(h1),
	.prose :global(h2),
	.prose :global(h3),
	.prose :global(h4) {
		font-weight: 700;
		margin-bottom: 1rem;
		padding-bottom: 0.5rem;
		line-height: 1.25;
		position: relative;
		scroll-margin-top: 3rem;
	}

	.prose :global(h1 a),
	.prose :global(h2 a),
	.prose :global(h3 a),
	.prose :global(h4 a) {
		color: inherit !important;
		text-decoration: none !important;
	}

	.prose :global(h1 a:hover),
	.prose :global(h2 a:hover),
	.prose :global(h3 a:hover),
	.prose :global(h4 a:hover) {
		color: var(--color-surface-200) !important;
	}

	.prose :global(h1) {
		font-size: 2rem;
		border-bottom: 2px solid white;
	}

	.prose :global(h2) {
		font-size: 1.5rem;
		border-bottom: 2px solid white;
	}

	.prose :global(h3) {
		font-size: 1.25rem;
		border-bottom: 2px solid white;
	}

	.prose :global(p) {
		margin-bottom: 1.5rem;
		line-height: 1.75;
	}

	.prose :global(a) {
		color: var(--color-blue-400);
		text-decoration: underline;
		transition: color 0.2s;
	}

	.prose :global(a:hover) {
		color: var(--color-blue-500);
	}

	.prose :global(img) {
		border-radius: 8px;
		margin: 1.5rem auto;
		max-width: 100%;
		box-shadow: 0 8px 16px rgba(0, 0, 0, 0.5);
		border: 6px solid var(--color-surface-400);
	}

	@media (max-width: 768px) {
		.prose :global(img) {
			border: 4px solid var(--color-surface-400);
		}
	}

	.prose :global(figure.prose-image-figure) {
		display: block;
		margin: 2rem auto;
		text-align: center;
		max-width: 100%;
	}

	.prose :global(figcaption.prose-image-caption) {
		font-size: 0.9rem;
		font-style: italic;
		line-height: 1.2;
	}

	.prose :global(pre) {
		border-radius: 8px;
		padding: 1rem;
		overflow-x: auto;
		margin: 1.5rem 0;
		font-size: 0.875rem;
		line-height: 1.5;
	}

	.prose :global(code) {
		font-family: 'Courier New', monospace;
	}

	.prose :global(p code) {
		background: #24292e;
		padding: 0.2rem 0.4rem;
		border-radius: 4px;
		font-size: 0.875em;
		color: #f97583;
	}

	.prose :global(blockquote) {
		border-left: 4px solid var(--color-surface-200);
		padding-left: 1rem;
		font-style: italic;
		color: var(--color-surface-100);
		margin: 1.5rem 0;
	}

	.prose :global(ul) {
		margin: 1.25rem 0;
		padding-left: 2rem;
		list-style-type: disc;
		list-style-position: outside;
	}

	.prose :global(ol) {
		margin: 1.25rem 0;
		padding-left: 2rem;
		list-style-type: decimal;
		list-style-position: outside;
	}

	.prose :global(li ul),
	.prose :global(li ol) {
		margin: 0.5rem 0;
	}

	.prose :global(li) {
		margin-bottom: 0.5rem;
		display: list-item;
	}

	.prose :global(table) {
		width: 100%;
		border-collapse: collapse;
		margin: 1.5rem 0;
	}

	.prose :global(th),
	.prose :global(td) {
		border: 1px solid white;
		padding: 0.75rem;
		text-align: left;
	}

	.prose :global(th) {
		background: var(--color-surface-300);
		font-weight: 600;
	}

	/*
	 * Glightbox styles
	 */
	:global(.glightbox-dark .goverlay) {
		background: rgba(0, 0, 0, 0.92);
		backdrop-filter: blur(4px);
	}

	:global(.glightbox-dark .gcontainer) {
		padding: 1.5rem;
		box-sizing: border-box;
	}

	:global(.glightbox-dark .gslide) {
		height: 100%;
	}

	:global(.glightbox-dark .gslide-inner-content) {
		width: 100%;
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	:global(.glightbox-dark .ginner-container) {
		max-width: calc(100vw - 3rem);
		max-height: calc(100vh - 3rem);
		height: 100%;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		gap: 1rem;
	}

	:global(.glightbox-dark .gslide-media) {
		flex: 1 1 auto;
		min-height: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: 8px;
		border: 4px solid var(--color-surface-400);
		box-shadow: 0 8px 32px rgba(0, 0, 0, 0.6);
		overflow: hidden;
	}

	:global(.glightbox-dark .gslide-media img) {
		max-height: 100% !important;
		max-width: 100%;
		width: auto;
		height: auto;
		display: block;
	}

	:global(.glightbox-dark .gslide-description) {
		flex: 0 0 auto;
		background: var(--color-surface-900);
		border: 2px solid var(--color-surface-300);
		border-radius: 8px;
		padding: 0.5rem 0.75rem;
		max-width: 100%;
	}

	:global(.glightbox-dark .gslide-title) {
		color: white;
		font-size: 0.9rem;
		font-weight: 600;
	}

	:global(.glightbox-dark .gprev),
	:global(.glightbox-dark .gnext),
	:global(.glightbox-dark .gclose) {
		position: fixed;
		z-index: 99999;
		cursor: pointer;
		border: none;
		background: rgba(39, 39, 39, 0.72);
		border-radius: 8px;
		width: 44px;
		height: 44px;
		display: flex;
		align-items: center;
		justify-content: center;
		transition: background 0.2s;
	}

	:global(.glightbox-dark .gprev:hover),
	:global(.glightbox-dark .gnext:hover),
	:global(.glightbox-dark .gclose:hover) {
		background: rgba(207, 207, 207, 0.24);
	}

	:global(.glightbox-dark .gprev svg),
	:global(.glightbox-dark .gnext svg),
	:global(.glightbox-dark .gclose svg) {
		fill: white;
		width: 20px;
		height: 20px;
	}

	:global(.glightbox-dark .gprev) {
		left: 1rem;
		top: 50%;
		transform: translateY(-50%);
	}

	:global(.glightbox-dark .gnext) {
		right: 1rem;
		top: 50%;
		transform: translateY(-50%);
	}

	:global(.glightbox-dark .gclose) {
		top: 1rem;
		right: 1rem;
	}

	:global(.glightbox-dark .gloader) {
		border-color: var(--color-surface-300);
		border-top-color: white;
	}

	@media (max-width: 768px) {
		:global(.glightbox-dark .gcontainer) {
			padding: 0.75rem;
		}

		:global(.glightbox-dark .ginner-container) {
			max-width: calc(100vw - 1.5rem);
			max-height: calc(100vh - 1.5rem);
			height: 100%;
			display: flex;
			flex-direction: column;
			justify-content: center;
			align-items: center;
			gap: 0.75rem;
		}

		:global(.glightbox-dark .gslide-title) {
			text-align: center;
		}

		:global(.glightbox-dark .gslide-media) {
			min-height: 0;
			overflow: hidden;
			border: 0;
		}

		:global(.glightbox-dark .gslide-description) {
			background: var(--color-surface-900) !important;
		}

		:global(.glightbox-dark .gslide-media img) {
			max-width: 100%;
			max-height: 100% !important;
			display: block;
			border: 4px solid var(--color-surface-400);
			border-radius: 8px;
		}

		:global(.glightbox-dark .gprev),
		:global(.glightbox-dark .gnext) {
			width: 36px;
			height: 36px;
			top: auto;
			bottom: 1.25rem;
			transform: none;
		}

		:global(.glightbox-dark .gprev) {
			left: 1.25rem;
		}

		:global(.glightbox-dark .gnext) {
			right: 1.25rem;
		}
	}
</style>
