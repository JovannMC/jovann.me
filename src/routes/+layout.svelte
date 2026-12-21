<script lang="ts">
	import { afterNavigate, beforeNavigate } from '$app/navigation';
	import { fade, fly, slide } from 'svelte/transition';
	import { onMount } from 'svelte';
	import '../app.css';

	import Footer from '#lib/components/Footer.svelte';
	import { quintOut } from 'svelte/easing';
	import { duration, goingLeft } from '#lib/utils/animation.ts';
	import { page } from '$app/state';

	let { children } = $props();

	const items = [
		{
			name: 'Home',
			url: '/',
			activeMatch: (pathname: string) => pathname === '/'
		},
		{
			name: 'Blog',
			url: '/blog',
			activeMatch: (pathname: string) => pathname === '/blog' || pathname === '/blog/'
		},
		{
			name: 'Contact',
			url: '/contact',
			activeMatch: (pathname: string) => pathname.startsWith('/contact')
		},
		{
			name: 'Projects',
			url: '/projects',
			activeMatch: (pathname: string) => pathname.startsWith('/projects')
		}
	];

	let menuOpen = $state(false);
	let viewportWidth = $state(0);

	onMount(() => {
		const updateViewportWidth = () => {
			viewportWidth = document.documentElement.clientWidth;
		};
		updateViewportWidth();
		window.addEventListener('resize', updateViewportWidth);
		return () => window.removeEventListener('resize', updateViewportWidth);
	});

	function toggleMenu() {
		menuOpen = !menuOpen;
	}

	beforeNavigate((e) => {
		const oldIndex = items.findIndex((i) => i.activeMatch(e.from?.url.pathname || ''));
		const newIndex = items.findIndex((i) => i.activeMatch(e.to?.url.pathname || ''));
		goingLeft.set(newIndex < oldIndex);
	});

	afterNavigate(() => {
		// Fixes sveltekit issue w/ scroll preservation on navigation
		document.getElementById('page')?.scrollTo(0, 0);
		menuOpen = false;
	});
</script>

<svelte:head>
	<!-- Favicons -->
	<link rel="manifest" href="/site.webmanifest" />
	<link rel="icon" type="image/png" sizes="192x192" href="/images/favicons/android-chrome-192x192.png" />
	<link rel="icon" type="image/png" sizes="512x512" href="/images/favicons/android-chrome-512x512.png" />
	<link rel="apple-touch-icon" sizes="180x180" href="/images/favicons/apple-touch-icon.png" />
	<link rel="icon" type="image/png" sizes="16x16" href="/images/favicons/favicon-16x16.png" />
	<link rel="icon" type="image/png" sizes="32x32" href="/images/favicons/favicon-32x32.png" />
	<link rel="icon" type="image/x-icon" href="/favicon.ico" />
</svelte:head>

<div class="main flex min-h-screen flex-col">
	<header class="bg-surface-900 fixed top-0 right-0 left-0 z-50 shadow-lg">
		<div class="flex flex-col gap-4 p-4">
			<div class="flex items-center justify-between">
				<nav class="flex items-center gap-4 sm:gap-0">
					<!-- Hamburger menu -->
					<button
						class="h-8 w-8 cursor-pointer sm:hidden"
						onclick={toggleMenu}
						aria-label="Navigation bar menu"
						aria-expanded={menuOpen}
						aria-controls="mobile-menu"
					>
						<svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
						</svg>
					</button>
					<!-- Wordmark -->
					<a href="/">
						<!-- pc logo -->
						<img class="block h-9 sm:hidden" src="/images/jovannmc_white.png" alt="JovannMC wordmark logo" />
					</a>
					<a href="/">
						<!--  mobile logo -->
						<img class="hidden h-9 sm:block" src="/images/jovannmc_white_wordmark.png" alt="JovannMC logo" />
					</a>
				</nav>
				<nav class="hidden items-center gap-8 sm:flex">
					{#each items as item (item.name)}
						<a
							href={item.url}
							class="{item.activeMatch(page.url.pathname) ? 'font-bold' : ''} {item.name === 'Projects'
								? 'border-success-600 rounded-full border-2 px-4 py-1 text-sm transition-[filter] hover:brightness-75'
								: ''}"
							data-sveltekit-preload-data="hover"
						>
							{item.name}
						</a>
					{/each}
				</nav>
			</div>
		</div>
	</header>

	<!-- Hamburger menu contents -->
	<div class={`md:hidden ${menuOpen ? 'open' : ''}`}>
		{#if menuOpen}
			<div id="mobile-menu" transition:slide={{ duration: 300 }} class="fixed top-(--navbar-height) left-0 z-40 w-full">
				<div class="bg-surface-900 flex flex-col items-center justify-center gap-1 px-4 py-2 shadow-lg">
					{#each items as item (item.name)}
						<a
							href={item.url}
							class="block w-full py-2 text-center {item.activeMatch(page.url.pathname)
								? 'font-bold'
								: ''} {item.name === 'Projects' ? 'border-success-600 mb-2 rounded-full border-2 px-4 py-1' : ''}"
							data-sveltekit-preload-data="tap"
						>
							{item.name}
						</a>
					{/each}
				</div>
			</div>
		{/if}
	</div>

	<!-- Main content -->
	<main id="page" class="container mx-auto mt-(--navbar-height) grid h-full flex-1 grid-cols-1 grid-rows-1">
		{#key page.url.pathname}
			<div
				class="col-start-1 row-start-1"
				in:fly={{
					x: $goingLeft ? -viewportWidth : viewportWidth,
					duration,
					easing: quintOut,
					delay: 25
				}}
				out:fly={{
					x: $goingLeft ? viewportWidth : -viewportWidth,
					duration,
					easing: quintOut
				}}
			>
				<div
					class="flex flex-col"
					in:fade={{
						duration,
						easing: quintOut,
						delay: 100
					}}
					out:fade={{
						duration,
						easing: quintOut,
						delay: 200
					}}
				>
					{@render children()}
				</div>
			</div>
		{/key}
	</main>

	<!-- Footer -->
	<footer>
		<Footer />
	</footer>
</div>

<style>
	:root {
		--navbar-height: 68px;
	}

	:global(.splide__track),
	:global(.splide__slide),
	:global(.splide__list) {
		overflow: visible !important;
	}
</style>
