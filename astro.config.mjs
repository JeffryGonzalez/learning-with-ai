// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: 'Learning with AI an LLMs',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/jeffrygonzalez/learning-with-ai' }],
			sidebar: [
				{
					label: 'Guides',
					items: [
						// Each item here is one entry in the navigation menu.
						{ label: 'Example Guide', slug: 'guides/example' },
					],
				},
				{
					label: 'Reference',
					items: [{ autogenerate: { directory: 'reference' } }],
				},
				{
					label: 'Labs',
					items: [{autogenerate: { directory: 'labs'}}]
				}
			],
		}),
	],
});
