// @ts-check
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// Dominio propio servido por GitHub Pages (ver public/CNAME).
	site: 'https://somospye.org',
	// La dev toolbar se superpone con la barra de Impeccable Live.
	devToolbar: { enabled: false },
	integrations: [sitemap()],
	vite: {
		plugins: [tailwindcss()],
	},
});
