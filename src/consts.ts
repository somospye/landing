import type { SvgComponent } from 'astro/types';
import DiscordLogo from './assets/icons/discord.svg';
import InstagramLogo from './assets/icons/instagram.svg';
import LinkedinLogo from './assets/icons/linkedin.svg';
import XLogo from './assets/icons/x.svg';
import YoutubeLogo from './assets/icons/youtube.svg';

export const GITHUB_URL = 'https://github.com/somospye';
export const DISCORD_INVITE_URL = 'https://discord.gg/programacion';
export const TWITTER_URL = 'https://x.com/somospye';
export const INSTAGRAM_URL = 'https://www.instagram.com/somospye';
export const LINKEDIN_URL = 'https://www.linkedin.com/company/somospye/';
export const YOUTUBE_URL = 'https://www.youtube.com/@somospye';

export interface NavLink {
	name: string;
	href: string;
}

export const NAVIGATION_LINKS: NavLink[] = [
	{ name: 'Unirme', href: DISCORD_INVITE_URL },
	{ name: 'Eventos', href: '/eventos/' },
	{ name: 'Contactos', href: '#contact' },
	{ name: 'GitHub', href: GITHUB_URL },
];

interface SocialLink {
	name: string;
	href: string;
	icon: SvgComponent;
}

export const SOCIAL_LINKS: SocialLink[] = [
	{
		name: 'Discord',
		href: DISCORD_INVITE_URL,
		icon: DiscordLogo,
	},
	{
		name: 'X',
		href: TWITTER_URL,
		icon: XLogo,
	},
	{
		name: 'YouTube',
		href: YOUTUBE_URL,
		icon: YoutubeLogo,
	},
	{
		name: 'Instagram',
		href: INSTAGRAM_URL,
		icon: InstagramLogo,
	},
	{
		name: 'LinkedIn',
		href: LINKEDIN_URL,
		icon: LinkedinLogo,
	},
];

/** `true` para enlaces absolutos que salen del sitio. */
export function isExternalLink(href: string): boolean {
	return href.startsWith('http://') || href.startsWith('https://');
}
