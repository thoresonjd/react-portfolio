import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
	plugins: [react()],
	// Relative asset paths, so the build also works from a subfolder (e.g. a GitHub Pages project site)
	base: './',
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
