import adapter from '@sveltejs/adapter-vercel';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { mdsvex } from 'mdsvex';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Allow .md files to be treated as Svelte components
	extensions: ['.svelte', '.md'],

	preprocess: [
		vitePreprocess(),
		// Configure mdsvex with layouts
		mdsvex({
			extensions: ['.md'],
			layout: {
				// Frontmatter "layout: blog" maps to this file (absolute path)
				blog: join(__dirname, './src/routes/blog/post.svelte')
			},
			smartypants: {
				dashes: 'oldschool'
			}
		})
	],

	kit: {
		adapter: adapter({
			runtime: 'nodejs20.x'
		}),
		alias: {
			$components: 'src/components',
			$lib: 'src/lib'
		}
	}
};

export default config;
