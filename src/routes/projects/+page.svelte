<script lang="ts">
	import Card from '#lib/components/Card.svelte';
	import Container from '#lib/components/Container.svelte';
	import Seo from '#lib/components/Seo.svelte';

	import { projectCategories } from '#lib/data/projects.ts';

	import { Splide, SplideSlide } from '@splidejs/svelte-splide';
	import '@splidejs/svelte-splide/css';
	import { splideOptions as options } from '#lib/utils/splide.ts';
</script>

<Seo
	title="Projects"
	description="Find some of the projects I've worked on! Web development, software development, games, and other stuff!"
	keywords="JovannMC, projects, software development, programming, open source"
/>

<Container title="My projects!">
	<p class="justify-center text-center text-xl">
		Here are some of the projects I've worked on: web development, software development, games, and other stuff!<br />
		<br />
		Click on any of the project cards to visit and learn more about them.
	</p>
</Container>

{#each projectCategories as category (category.category)}
	<Container title={category.category}>
		<Splide {options} aria-label={category.category}>
			{#each category.projects as project (project.title)}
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
	</Container>
{/each}
