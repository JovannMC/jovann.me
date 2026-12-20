<script lang="ts">
	interface Props {
		src: string;
		// Width and height accept CSS length values
		width?: string;
		height?: string;
		aspectRatio?: string;
		transparent?: boolean;
		loading?: boolean;
		hoverEffect?: boolean;
		alt?: string;
	}

	let {
		src = '',
		width = '',
		height = '',
		aspectRatio = '',
		transparent = false,
		loading = false,
		hoverEffect = false,
		alt = ''
	}: Props = $props();

	let imageFailed = $state(false);
	const cssAspectRatio = $derived(aspectRatio.replace(':', ' / '));
</script>

<div
	class={`image-container relative overflow-hidden rounded-lg ${!transparent ? 'bg-surface-400' : ''} ${loading ? 'animate-pulse' : ''} ${hoverEffect ? 'hover-effect' : ''}`}
	style={`width: ${width || '100%'}; ${height ? `height: ${height};` : ''} ${cssAspectRatio ? `aspect-ratio: ${cssAspectRatio};` : ''}`}
>
	{#if !loading && !imageFailed}
		<img class="h-full w-full object-cover" {src} {alt} onerror={() => (imageFailed = true)} />
	{/if}
</div>

<style>
	.image-container {
		transition:
			transform 0.3s ease,
			box-shadow 0.3s ease;
		transform: scale(1);
	}
	.image-container.hover-effect {
		box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
	}
	.image-container.hover-effect:hover,
	.image-container.hover-effect:active,
	.image-container.hover-effect:focus {
		transform: scale(1.05);
		box-shadow: 0 10px 15px rgba(0, 0, 0, 0.2);
	}
</style>
