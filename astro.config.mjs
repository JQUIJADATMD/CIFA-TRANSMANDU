// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { existsSync } from 'node:fs';

if (existsSync('.env')) {
	process.loadEnvFile();
}

const site = process.env.SITE_URL;

export default defineConfig({
	build: {
		inlineStylesheets: 'always',
	},
	...(site ? { site, integrations: [sitemap()] } : {}),
});
