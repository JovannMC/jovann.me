import type { Options } from '@splidejs/svelte-splide';

export const splideOptions: Options = {
	type: 'loop',
	gap: '2rem',
	pagination: false,
	autoplay: true,
	mediaQuery: 'min',
	perPage: 1,
	breakpoints: {
		1024: {
			perPage: 3,
			perMove: 1,
			drag: 'free'
		},
		768: {
			perPage: 2,
			perMove: 1,
			drag: 'free'
		}
	}
};
