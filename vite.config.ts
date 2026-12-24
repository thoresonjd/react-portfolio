import { copyFileSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * GitHub Pages can't send every path to index.html, but it does serve 404.html for paths it doesn't know.
 * A copy of the app there lets links like /services load. Vercel and Netlify use their own rewrites instead.
 */
const spaFallback = (): Plugin => ({
	name: 'spa-fallback-404',
	apply: 'build',
	enforce: 'post',
	writeBundle(options): void {
		if (options.dir) {
			copyFileSync(join(options.dir, 'index.html'), join(options.dir, '404.html'));
		}
	}
});

export default defineConfig({
	plugins: [react(), spaFallback()],
	// Where the site lives. Leave it at '/' for a domain of its own (Vercel, Netlify, a custom domain).
	// For a GitHub Pages project site at username.github.io/repo-name, change it to '/repo-name/'.
	base: '/',
	server: {
		port: 3000,
		// Set BROWSER=none to stop the dev server from opening a browser tab
		open: process.env.BROWSER !== 'none'
	},
	build: {
		outDir: 'build',
		rolldownOptions: {
			output: {
				// Libraries get their own files: smaller downloads, and they stay cached when only your content changes
				codeSplitting: {
					groups: [
						{ name: 'react', test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/, priority: 4 },
						{ name: 'mui', test: /node_modules[\\/](@mui|@emotion|jss[^\\/]*|@popperjs)[\\/]/, priority: 3 },
						{ name: 'particles', test: /node_modules[\\/](react-)?tsparticles[^\\/]*[\\/]/, priority: 2 },
						{ name: 'vendor', test: /node_modules/, priority: 1 }
					]
				}
			}
		}
	}
});
