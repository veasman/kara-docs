// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://veasman.github.io',
	base: '/kara-docs',
	trailingSlash: 'ignore',
	integrations: [
		starlight({
			expressiveCode: {
				shiki: {
					// Treat `conf` fences as INI — same enough for kara-gate.conf,
					// which is the dominant code style on this site.
					langAlias: {
						conf: 'ini',
					},
				},
			},
			title: 'kara',
			description:
				'A Wayland desktop environment in Rust. Tiling compositor, status bar, theming daemon, and first-party tools — shipped as one monorepo.',
			favicon: '/favicon.svg',
			social: [
				{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/veasman/kara',
				},
			],
			customCss: [
				'@fontsource/jetbrains-mono/400.css',
				'@fontsource/jetbrains-mono/500.css',
				'@fontsource/jetbrains-mono/700.css',
				'@fontsource/inter/400.css',
				'@fontsource/inter/500.css',
				'@fontsource/inter/600.css',
				'@fontsource/inter/700.css',
				'./src/styles/custom.css',
			],
			editLink: {
				baseUrl: 'https://github.com/veasman/kara-docs/edit/main/',
			},
			lastUpdated: true,
			sidebar: [
				{
					label: 'Introduction',
					items: [
						{ label: 'What is kara', slug: 'introduction/what-is-kara' },
						{ label: 'Status & compatibility', slug: 'introduction/status' },
						{ label: 'License', slug: 'introduction/license' },
					],
				},
				{
					label: 'Install',
					items: [
						{ label: 'Arch / Artix (AUR)', slug: 'install/aur' },
						{ label: 'From source', slug: 'install/from-source' },
						{ label: 'First launch', slug: 'install/first-launch' },
					],
				},
				{
					label: 'Quick tour',
					items: [
						{ label: 'Default keybinds', slug: 'tour/keybinds' },
						{ label: 'Workspaces & windows', slug: 'tour/workspaces' },
						{ label: 'Scratchpad', slug: 'tour/scratchpad' },
					],
				},
				{
					label: 'Configuration',
					items: [
						{ label: 'The config file', slug: 'configuration/overview' },
						{ label: 'Variables', slug: 'configuration/variables' },
						{ label: 'Keybinds', slug: 'configuration/keybinds' },
						{ label: 'Autostart', slug: 'configuration/autostart' },
						{ label: 'Rules', slug: 'configuration/rules' },
						{ label: 'Scratchpads', slug: 'configuration/scratchpads' },
						{ label: 'Bar', slug: 'configuration/bar' },
						{ label: 'Monitors', slug: 'configuration/monitors' },
						{ label: 'Environment', slug: 'configuration/environment' },
						{ label: 'Commands', slug: 'configuration/commands' },
					],
				},
				{
					label: 'Theming',
					items: [
						{ label: 'Concept', slug: 'theming/concept' },
						{ label: 'theme.toml reference', slug: 'theming/theme-toml' },
						{ label: 'Color system', slug: 'theming/colors' },
						{ label: 'Variants', slug: 'theming/variants' },
						{ label: 'SVG borders', slug: 'theming/svg-borders' },
						{ label: 'Custom wallpapers', slug: 'theming/wallpapers' },
						{ label: 'Build your own theme', slug: 'theming/tutorial' },
						{ label: 'Renderers', slug: 'theming/renderers' },
					],
				},
				{
					label: 'Tools',
					items: [
						{ label: 'kara-gate (compositor)', slug: 'tools/kara-gate' },
						{ label: 'kara-sight (bar)', slug: 'tools/kara-sight' },
						{ label: 'kara-beautify (theming)', slug: 'tools/kara-beautify' },
						{ label: 'kara-summon (launcher)', slug: 'tools/kara-summon' },
						{ label: 'kara-whisper (notifications)', slug: 'tools/kara-whisper' },
						{ label: 'kara-glimpse (screenshots)', slug: 'tools/kara-glimpse' },
						{ label: 'kara-veil (lock)', slug: 'tools/kara-veil' },
						{ label: 'kara-toe (terminal)', slug: 'tools/kara-toe' },
					],
				},
				{
					label: 'Hacking',
					items: [
						{ label: 'Repo structure', slug: 'hacking/structure' },
						{ label: 'Building & testing', slug: 'hacking/building' },
						{ label: 'Contributing', slug: 'hacking/contributing' },
					],
				},
				{
					label: 'FAQ & troubleshooting',
					slug: 'faq',
				},
			],
		}),
	],
});
