<script lang="ts">
	import CardWrapper from './CardWrapper.svelte';

	interface Props {
		title?: string;
		description?: string;
		footer?: string;
		thumbnail?: string;
		href?: string;
		thumbnailClass?: string;
		loading?: boolean;
	}

	let {
		title = '',
		description = '',
		footer = '',
		thumbnail = '',
		href = '',
		thumbnailClass = '',
		loading = false
	}: Props = $props();

	let imageFailed = $state(false);
</script>

<CardWrapper {href}>
	<header>
		{#if loading || imageFailed}
			<div class="bg-surface-500 h-64"></div>
		{:else if thumbnail}
			<img
				src={thumbnail}
				alt={title}
				loading="lazy"
				decoding="async"
				class={`h-64 w-full ${thumbnailClass}`}
				onerror={() => (imageFailed = true)}
			/>
		{:else}
			<img
				src="/images/jovannmc_white.png"
				alt={title}
				loading="lazy"
				decoding="async"
				class={`bg-surface-500 h-64 w-full object-contain p-12 ${thumbnailClass}`}
				onerror={() => (imageFailed = true)}
			/>
		{/if}
	</header>

	<div class="flex flex-col p-4">
		<h3 class="mb-4 text-xl font-bold">{title}</h3>
		<p class="text-surface-200 text-wrap">{description}</p>
	</div>

	<footer class="pb-4 pl-4">
		<p class="text-surface-300 m-0 text-sm">{footer}</p>
	</footer>
</CardWrapper>
