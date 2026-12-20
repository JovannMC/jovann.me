<script lang="ts">
	import Container from '#lib/components/Container.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { formatCount } from '#lib/utils/posts.ts';
	import { onMount } from 'svelte';

	let { data } = $props();
	let viewCounts = $state<Record<string, number>>({});

	onMount(async () => {
		if (!data.posts.length) return;
		try {
			const slugs = data.posts.map((p) => p.slug).join(',');
			const res = await fetch(`/api/views?slugs=${encodeURIComponent(slugs)}`);
			if (!res.ok) return;
			const { counts } = await res.json();
			viewCounts = counts ?? {};
		} catch (err) {
			console.error(`error fetching view counts: ${err}`);
		}
	});
</script>

<Seo
	title="Blog"
	description="Some little posts where I write about stuff! Personal updates, findings, deep dives, and more."
	keywords="JovannMC, blog, deep dives, personal updates, programming"
	jsonLd={{
		'@context': 'https://schema.org',
		'@type': 'Blog',
		name: "JovannMC's Blog",
		description: 'Some little posts where I write about stuff! Personal updates, findings, deep dives, and more.',
		url: 'https://jovann.me/blog',
		author: {
			'@type': 'Person',
			name: 'JovannMC',
			url: 'https://jovann.me'
		},
		blogPost: data.posts.map((post) => ({
			'@type': 'BlogPosting',
			headline: post.title,
			url: `https://jovann.me/blog/${post.slug}`,
			datePublished: post.date,
			description: post.description ?? undefined,
			author: {
				'@type': 'Person',
				name: 'JovannMC',
				url: 'https://jovann.me'
			},
			publisher: {
				'@type': 'Person',
				name: 'JovannMC',
				url: 'https://jovann.me'
			}
		}))
	}}
/>

<Container title="Blog">
	<p class="mb-8 justify-center text-center text-xl">
		Some little posts where I write about stuff! Personal updates, findings, deep dives, and more.
	</p>

	{#if data.posts.length === 0}
		<p class="text-surface-200 text-center">No posts yet. Check back soon!</p>
	{:else}
		<div class="grid grid-cols-1 gap-8 md:grid-cols-2">
			{#each data.posts as post, i (post.slug)}
				<article
					class="bg-surface-900 border-surface-500 hover:border-surface-300 rounded-lg border-2 p-6 transition-colors
                        {data.posts.length % 2 === 1 && i === data.posts.length - 1 ? 'md:col-span-2' : ''}"
				>
					<a href="/blog/{post.slug}" class="block">
						<h2 class="text-2xl font-bold transition-colors">
							{post.title}
						</h2>
						{#if post.description}
							<p class="text-surface-200 mt-2">{post.description}</p>
						{/if}
						<div class="text-surface-300 mt-6 flex items-center gap-3 text-sm">
							{#if post.date}
								<time>
									{new Date(post.date).toLocaleDateString()}
								</time>
							{/if}
							<span class="ml-auto">Views: {formatCount(viewCounts?.[post.slug])}</span>
						</div>
					</a>
				</article>
			{/each}
		</div>
	{/if}
</Container>
