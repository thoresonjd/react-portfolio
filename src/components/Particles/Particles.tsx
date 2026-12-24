import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Particles as ReactParticles } from 'react-tsparticles';
import { loadFull } from 'tsparticles';
import { ISourceOptions, Engine } from 'tsparticles-engine';
import { usePalette } from '../../theme';
import particlesConfig from './particles-config.json';

/*
 * On iPhone and iPad the canvas covers the whole page and scrolls with it, so the squares reach under
 * Safari's bars (see .ios in App.css). It then needs more squares for a long page, spread out again
 * whenever the page changes size, e.g. after moving to another page.
 */
const COVERS_PAGE: boolean = document.documentElement.classList.contains('ios');
// About one square per this many square pixels, the same density a phone screen had with the screen-sized canvas
const AREA_PER_PARTICLE: number = 1050;
// Keeps very long pages smooth; they just get a few fewer squares per screen
const MAX_PARTICLES: number = 1500;
// Ignore small changes (a late image, a font swap) so the squares don't reshuffle for nothing
const RESIZE_THRESHOLD: number = 60;

interface Size {
	width: number,
	height: number
}

const measurePage = (): Size => {
	const root: HTMLElement | null = document.getElementById('root');
	return { width: root?.offsetWidth ?? 0, height: root?.offsetHeight ?? 0 };
};

/** The page's size, updated once it settles after a change */
const usePageSize = (enabled: boolean): Size | null => {
	const [size, setSize] = useState<Size | null>(() => (enabled ? measurePage() : null));

	useEffect(() => {
		const root: HTMLElement | null = document.getElementById('root');
		if (!enabled || !root) {
			return undefined;
		}
		let timer: number | undefined;
		const observer: ResizeObserver = new ResizeObserver(() => {
			window.clearTimeout(timer);
			timer = window.setTimeout(() => {
				const next: Size = measurePage();
				setSize((current: Size | null) => (
					current && current.width === next.width && Math.abs(current.height - next.height) < RESIZE_THRESHOLD ? current : next
				));
			}, 250);
		});
		observer.observe(root);
		return () => {
			observer.disconnect();
			window.clearTimeout(timer);
		};
	}, [enabled]);

	return size;
};

export const Particles: React.FC = (): JSX.Element => {
	const { palette } = usePalette();
	const pageSize: Size | null = usePageSize(COVERS_PAGE);

	const initParticles = useCallback(async (engine: Engine) => {
		await loadFull(engine);
	}, []);

	// Recolor the particles and their hover effects to match the active palette
	const options: ISourceOptions = useMemo(() => {
		const color: string = palette.particle;
		const config: any = JSON.parse(JSON.stringify(particlesConfig));
		config.particles.color.value = ['#ffffff', color];
		config.interactivity.modes.bubble.color = color;
		config.interactivity.modes.grab.links.color = color;
		if (pageSize) {
			// Sized by App.css instead of pinned to the screen
			config.fullScreen.enable = false;
			// Drawn at 1x: a page-sized canvas at the phone's 3x would use far more memory than Safari allows a canvas
			config.detectRetina = false;
			config.particles.number.value = Math.min(MAX_PARTICLES, Math.round((pageSize.width * pageSize.height) / AREA_PER_PARTICLE));
		}
		return config as ISourceOptions;
	}, [palette.particle, pageSize]);

	return (
		<ReactParticles init={initParticles} options={options} />
	);
};
