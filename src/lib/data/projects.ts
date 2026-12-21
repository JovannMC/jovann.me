export const PROJECT_CATEGORIES = [
	'Software Development',
	'Web Development',
	'Minecraft Development',
	'"Game" Development'
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export interface Project {
	title: string;
	description: string;
	category: ProjectCategory;
	footer?: string;
	thumbnail?: string;
	href?: string;
	thumbnailClass?: string;
	featured?: boolean;
}

export interface Video {
	title: string;
	description: string;
	footer?: string;
	thumbnail?: string;
	href?: string;
}

export const projects: Project[] = [
	{
		title: 'SlimeTora',
		description: 'A program that connects all HaritoraX trackers to the SlimeVR server.',
		category: 'Software Development',
		footer: 'Electron/TS',
		thumbnail: '/images/projects/slimetora_icon.webp',
		thumbnailClass: 'object-cover',
		href: 'https://github.com/OCSYT/SlimeTora',
		featured: true
	},
	{
		title: 'haritorax-interpreter',
		description: 'A node.js package that allows you to communicate with the HaritoraX FBT trackers.',
		category: 'Software Development',
		footer: 'NodeJS/TS',
		thumbnail: '/images/projects/haritorax-interpreter.png',
		href: 'https://github.com/JovannMC/haritorax-interpreter',
		thumbnailClass: 'object-cover'
	},
	{
		title: 'VERT.sh',
		description: 'The next-generation file converter. Open source, fully local* and free forever.',
		category: 'Web Development',
		footer: 'SvelteKit/TS/WASM',
		thumbnail: '/images/projects/vert.webp',
		href: 'https://vert.sh',
		thumbnailClass: 'object-cover',
		featured: true
	},
	{
		title: 'SlimeVR Website',
		description: 'Affordable, comfortable, wireless full-body tracking for VR - made numerous pages!',
		category: 'Web Development',
		footer: 'SolidJS/TS',
		thumbnail: '/images/projects/slimevr-team.webp',
		href: 'https://slimevr.dev/team',
		thumbnailClass: 'object-cover',
		featured: true
	},
	{
		title: 'silence-remover',
		description: 'A Python script to remove silence from the beginning and end of audio files.',
		category: 'Software Development',
		footer: 'Python',
		href: 'https://github.com/JovannMC/silence-remover',
		thumbnailClass: 'object-contain p-12 bg-surface-500',
		featured: true
	},
	{
		title: 'haritora-gx-poc',
		description: 'A proof-of-concept app that interprets the GX(6/2) dongle data for the HaritoraX Wireless.',
		category: 'Software Development',
		footer: 'Python',
		thumbnail: '/images/projects/haritora-gx-poc.png',
		href: 'https://github.com/JovannMC/haritora-gx-poc',
		thumbnailClass: 'object-contain p-2 bg-surface-500'
	},
	{
		title: 'ServerMC',
		description: 'A Minecraft server manager taking inspiration from MultiMC.',
		category: 'Software Development',
		footer: 'Electron/TS',
		thumbnail: '/images/projects/servermc.webp',
		href: 'https://github.com/JovannMC/ServerMC',
		thumbnailClass: 'object-cover'
	},
	{
		title: 'jovann.me',
		description: 'The website you\'re on! My personal (and more "serious") website.',
		category: 'Web Development',
		footer: 'SvelteKit/TS',
		thumbnailClass: 'object-contain p-12 bg-surface-500'
	},
	{
		title: 'TheSauceSage',
		description: 'A website for the content creator, TheSauceSage, and their SMP. A free commission.',
		category: 'Web Development',
		footer: 'Vanilla/JS',
		thumbnail: '/images/projects/thesaucesage.webp',
		href: 'https://thesaucesage.com/',
		thumbnailClass: 'object-cover'
	},
	{
		title: "Sky's portfolio",
		description: 'A small portfolio for Sky for their art and commissions. A free commission.',
		category: 'Web Development',
		footer: 'Vanilla/JS',
		thumbnail: '/images/projects/sky_pfp.webp',
		href: 'https://dootsky.re',
		thumbnailClass: 'object-cover'
	},
	{
		title: 'MentionChat',
		description: 'A simple plugin to mention other players in chat.',
		category: 'Minecraft Development',
		footer: 'Spigot/Java',
		thumbnail: '/images/projects/mentionchat.png',
		href: 'https://www.spigotmc.org/resources/mentionchat-mention-other-players-in-chat-1-8-1-20-4.111656/',
		thumbnailClass: 'object-contain p-2 bg-surface-500',
		featured: true
	},
	{
		title: 'PlayerInvincibility',
		description:
			"Let players be invincible to other player attacks. I couldn't find a similar plugin, so I did it myself!",
		category: 'Minecraft Development',
		footer: 'Spigot/Java',
		thumbnail: '/images/socials/spigotmc.webp',
		href: 'https://github.com/JovannMC/PlayerInvincibility',
		thumbnailClass: 'object-contain p-12 bg-surface-500'
	},
	{
		title: 'ArcherySMP',
		description: 'A plugin for the ArcherySMP server to add archers and hunters. A free commission.',
		category: 'Minecraft Development',
		footer: 'Spigot/Java',
		thumbnail: '/images/socials/spigotmc.webp',
		thumbnailClass: 'object-contain p-12 bg-surface-500'
	},
	{
		title: 'JustFly',
		description: 'Yet another flight plugin.',
		category: 'Minecraft Development',
		footer: 'Spigot/Java',
		thumbnail: '/images/socials/spigotmc.webp',
		href: 'https://www.spigotmc.org/resources/justfly-yet-another-flight-plugin.84407/',
		thumbnailClass: 'object-contain p-12 bg-surface-500'
	},
	{
		title: 'IslandTurfs',
		description: "A plugin recreating Protocraft's IslandTurfs minigame as a Spigot plugin.",
		category: 'Minecraft Development',
		footer: 'Spigot/Java',
		thumbnail: '/images/socials/spigotmc.webp',
		href: 'https://github.com/JovannMC/IslandTurfs',
		thumbnailClass: 'object-contain p-12 bg-surface-500'
	},
	{
		title: 'Salad Simulator',
		description: 'A (bad) game based off the program that earns you money, Salad.',
		category: '"Game" Development',
		footer: 'Unity/C#',
		thumbnail: '/images/projects/salad-simulator.webp',
		href: 'https://github.com/JovannMC/salad-simulator',
		thumbnailClass: 'object-cover',
		featured: true
	},
	{
		title: 'Salad Clicker',
		description: 'A (bad) clicker game.. also based off the program that earns you money, Salad.',
		category: '"Game" Development',
		footer: 'Unity/C#',
		thumbnail: '/images/projects/salad-clicker.webp',
		href: 'https://github.com/JovannMC/salad-clicker',
		thumbnailClass: 'object-cover'
	},
	{
		title: 'Actually Planned 3D Shooter',
		description: 'A really old Unity game I abandoned.. yeah that is actually the name.',
		category: '"Game" Development',
		footer: 'Unity/C#',
		thumbnail: '/images/projects/actually-planned-3d-shooter.webp',
		href: 'https://github.com/JovannMC/actually-planned-3d-shooter',
		thumbnailClass: 'object-cover'
	}
];

export const projectCategories: Array<{ category: ProjectCategory; projects: Project[] }> = PROJECT_CATEGORIES.map(
	(category) => ({
		category,
		projects: projects.filter((project) => project.category === category)
	})
);

export const featuredProjects: Project[] = projects.filter((project) => project.featured);

export const videos: Video[] = [
	{
		title: "i'm back again.. with a 24 hour stream!",
		description: "surprise! i'm back again, returning with a 24+ hour live stream challenge!",
		footer: 'April 4, 2025',
		thumbnail: '/images/videos/24_hour_stream.webp',
		href: 'https://www.youtube.com/watch?v=t8WeSwSCzZ0'
	},
	{
		title: 'finding insecure vnc sessions w/ VNC Resolver',
		description: "I take a look at ComputerNewb's VNC Resolver project and find.. concerning VNC sessions.",
		footer: 'May 23, 2024',
		thumbnail: '/images/videos/insecure_vnc_sessions.webp',
		href: 'https://www.youtube.com/watch?v=1KzjaRx9rWA'
	},
	{
		title: 'playing tf2.. with a drawing tablet? (NO KB/MOUSE)',
		description: "TF2 is a fun game, let's play it entirely on a drawing tablet. No keyboard or mouse allowed.",
		footer: 'September 14, 2023',
		thumbnail: '/images/videos/tf2_with_drawing_tablet.webp',
		href: 'https://www.youtube.com/watch?v=4gKv2x5-lMg'
	},
	{
		title: 'a cheaper FBT solution for PCVR and Quest users! | HaritoraX Wireless',
		description: 'I unbox the HaritoraX Wireless from Shiftall, a cheaper VR full body tracking kit using IMUs!',
		footer: 'January 26, 2024',
		thumbnail: '/images/videos/haritorax_wireless_unboxing.webp',
		href: 'https://www.youtube.com/watch?v=Ta7ZFd_VPDU'
	},
	{
		title: "what's a resonite ft. @AnnoyingRains | Resonite #1",
		description:
			"time for a social VR game that's not VRChat! i get introduced to Resonite by Resonite mentor and friend, AnnoyingRains.",
		footer: 'February 20, 2024',
		thumbnail: '/images/videos/whats_a_resonite.webp',
		href: 'https://www.youtube.com/watch?v=MZAYtfQpwFY'
	},
	{
		title: 'trolling apple with trollstore 2.0',
		description: 'trollstore 2.0 is out, and supports even more iOS versions thanks to a new exploit with CoreTrust!',
		footer: 'December 27, 2023',
		thumbnail: '/images/videos/trolling_apple_with_trollstore.webp',
		href: 'https://www.youtube.com/watch?v=_DCEyP5Qqdk'
	},
	{
		title: 'booting into an old IDE HDD w/ IDE to SATA adapter & VMs',
		description:
			"a year ago, i found an old windows xp laptop. i just got an IDE to SATA adapter, so let's try to get it working!",
		footer: 'September 26, 2023',
		thumbnail: '/images/videos/windows_xp_ide_hdd.webp',
		href: 'https://www.youtube.com/watch?v=9ON_-wmOfHk'
	},
	{
		title: 'fortnite.. with a drawing tablet? (NO KB/MOUSE) | Fortnite OG',
		description: 'time to play another game with a drawing tablet - Fortnite! No KB or mouse, just the drawing tablet.',
		footer: 'November 24, 2023',
		thumbnail: '/images/videos/fortnite_with_drawing_tablet.webp',
		href: 'https://www.youtube.com/watch?v=4MTo6PDZhSo'
	},
	{
		title: 'exploring my old roblox games',
		description: 'let\'s explore some of my "good" roblox games from when i joined roblox - early 2016!',
		footer: 'October 13, 2023',
		thumbnail: '/images/videos/old_roblox_games.webp',
		href: 'https://www.youtube.com/watch?v=kab5UHNQy_8'
	}
];
