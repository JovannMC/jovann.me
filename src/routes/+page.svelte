<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import { Splide, SplideSlide } from '@splidejs/svelte-splide';
	import '@splidejs/svelte-splide/css';
	import { onMount } from 'svelte';
	import TypeIt from 'typeit';

	import ActionButton from '#lib/components/ActionButton.svelte';
	import Card from '#lib/components/Card.svelte';
	import Container from '#lib/components/Container.svelte';
	import ResponsiveImage from '#lib/components/ResponsiveImage.svelte';
	import { featuredProjects as projects, videos } from '#lib/data/projects.ts';
	import { splideOptions as options } from '#lib/utils/splide.ts';

	const date = new Date();
	const birthDate = new Date(2008, 10, 27);
	const age =
		date.getFullYear() -
		birthDate.getFullYear() -
		(date.getMonth() < birthDate.getMonth() ||
		(date.getMonth() === birthDate.getMonth() && date.getDate() < birthDate.getDate())
			? 1
			: 0);

	onMount(() => {
		const phrases = [
			{ text: 'hates', deleteAfter: 150, typeAfter: 200 },
			{ text: 'loves technology', deleteAfter: 650, typeAfter: 650 },
			{ text: 'hangs out in VR', deleteAfter: 650, typeAfter: 650 },
			{ text: 'creates content', deleteAfter: 650, typeAfter: 650 },
			{ text: 'loves friends', deleteAfter: 650, typeAfter: 650 },
			{ text: 'sucks at programming', deleteAfter: 650, typeAfter: 650 },
			{ text: 'is gay af', deleteAfter: 70, typeAfter: 200 },
			{ text: 'is lazy af', deleteAfter: 650, typeAfter: 650 }
		];

		const typeItInstance = new TypeIt('#typewriter', {
			lifeLike: false,
			speed: 80,
			deleteSpeed: 40,
			loop: true,
			loopDelay: 650
		});

		phrases.forEach(({ text, deleteAfter, typeAfter }) => {
			typeItInstance.type(text).pause(deleteAfter).delete(text.length).pause(typeAfter);
		});

		typeItInstance.go();
	});
</script>

<Seo title="Home" keywords="JovannMC, personal website, portfolio, software developer, content creator, programming" />

<section class="content">
	<div class="flex flex-col items-center justify-center" style="min-height: calc(100vh - var(--navbar-height));">
		<div class="w-9/12 text-center lg:w-1/3">
			<h1 class="text-4xl font-bold">Hey!</h1>
			<p class="mt-2 text-xl">
				I'm <b>Maya</b>, better known online as <b>JovannMC</b>. I'm just another person that
				<span class="font-bold" id="typewriter"></span>.
				<!-- No JS -->
				<noscript>
					<del>hates</del> loves <b>technology</b>, creates <b>content</b>, hangs out with friends, and sucks at
					<b>programming</b>.
				</noscript>
			</p>
		</div>
	</div>

	<div class="scroll-indicator">
		<svg class="h-7 w-7 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
		</svg>
	</div>
</section>

<!-- TODO: add fade in scrolling effect? -->

<!-- About me Section -->
<Container title="A little about me!">
	<p class="text-center text-xl">
		I'm a {age} year old from the Philippines (living abroad) that grew up with technology, gaming, and the internet at a
		young age. I love learning new things, starting projects I never finish, and hanging out with friends (especially in VR)!<br
		/>
		<br />
		I do content creation, try to program stuff, and self-host random services on my "funny" project domain with a.. free
		VPS from Oracle. I also have way too many (26) VR full body trackers. Here are some of the "skills" I have in order of
		"experience" (not really):
	</p>
	<div class="flex flex-col items-center justify-center lg:flex-row lg:gap-16">
		<ResponsiveImage src="/images/jovann_hi.webp" width="22.25rem" aspectRatio="1:1" transparent={true} />
		<div class="mt-6 text-center lg:mt-0 lg:w-md lg:text-left xl:w-136">
			<ul class="flex list-inside list-disc flex-col gap-y-3 text-xl">
				<li>{age} years of life (via Earth)</li>
				<li>Content creation (video editing + bad thumbnails)</li>
				<li>Web development (svelte my beloved)</li>
				<li>Homelabbing / self-hosting stuff</li>
				<li>Java (via Minecraft plugins)</li>
				<li>C# (via Unity)</li>
				<li>..and sometimes "larping" cybersecurity / reverse engineering</li>
			</ul>
		</div>
	</div>
</Container>

<!-- Featured projects section -->
<Container title="Some of my work..">
	<Splide {options} aria-label="Featured projects">
		{#each projects as project (project.title)}
			<SplideSlide>
				<Card
					title={project.title}
					description={project.description}
					footer={project.footer}
					thumbnail={project.thumbnail}
					href={project.href}
					thumbnailClass={project.thumbnailClass}
				/>
			</SplideSlide>
		{/each}
	</Splide>
	<ActionButton text="Projects" href="/projects" />
</Container>

<!-- Featured videos section -->
<Container title="..and my videos too!">
	<Splide {options} aria-label="Featured videos">
		{#each videos as video (video.title)}
			<SplideSlide>
				<Card
					title={video.title}
					description={video.description}
					footer={video.footer}
					thumbnail={video.thumbnail}
					href={video.href}
				/>
			</SplideSlide>
		{/each}
	</Splide>
</Container>

<!-- Contact section -->
<Container title="Contact">
	<p class="justify-center text-center text-xl">
		That's some of my stuff - did you like my work? Want to contact me? Maybe to sponsor me or give me free stuff? (I
		wish)<br />
		Head over to the contact page to see all the (hundred) platforms you could use to contact me!
	</p>
	<div class="flex flex-col content-center items-center justify-center lg:flex-row lg:gap-16">
		<ResponsiveImage src="/images/jovann_pout.webp" width="20.75rem" aspectRatio="1:1" transparent={true} />
		<div class="mt-6 text-center lg:mt-0 lg:text-left">
			<div class="flex flex-col text-xl">
				<span class="mt-0 mb-2 text-center font-bold lg:text-left">You could contact to:</span>
				<ul class="flex list-inside list-disc flex-col gap-y-2">
					<li>get to know me and become friends :D</li>
					<li>report issues/ask for help on something I have</li>
					<li>suggest ideas for my next projects</li>
					<li>give me free stuff and support me! (pls ty)</li>
				</ul>
				<span class="mt-8 mb-2 text-center font-bold lg:text-left">You can't contact to:</span>
				<ul class="flex list-inside list-disc flex-col gap-y-2">
					<li>buy your (or give you) stuff; you'd be surprised</li>
					<li>get mad at me for who I am; tough luck</li>
				</ul>
			</div>
		</div>
	</div>

	<ActionButton text="Contact" href="/contact" />
</Container>

<br /><br />

<style>
	.content {
		position: relative;
		overflow: hidden;
	}
	.scroll-indicator {
		position: absolute;
		bottom: 1rem;
		left: 50%;
		transform: translateX(-50%);
		z-index: 10;
	}
</style>
