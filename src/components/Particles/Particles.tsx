import React, { useCallback, useMemo } from 'react';
import { Particles as ReactParticles } from 'react-tsparticles';
import { loadFull } from 'tsparticles';
import { ISourceOptions, Engine } from 'tsparticles-engine';
import { usePalette } from '../../theme';
import particlesConfig from './particles-config.json';

export const Particles: React.FC = (): JSX.Element => {
	const { palette } = usePalette();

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
		return config as ISourceOptions;
	}, [palette.particle]);

	return (
		<ReactParticles init={initParticles} options={options} />
	);
};
