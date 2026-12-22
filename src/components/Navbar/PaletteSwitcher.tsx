import React from 'react';
import { Palette, usePalette, useStyles } from '../../theme';

/** Row of color swatches in the top right of the navbar */
export const PaletteSwitcher: React.FC = (): JSX.Element | null => {
	const classes: any = useStyles();
	const { palette: active, palettes, setPalette } = usePalette();

	if (palettes.length < 2) {
		return null;
	}

	return (
		<div className={classes.paletteSwitcher} role='group' aria-label='Color theme'>
			{palettes.map((palette: Palette) => (
				<button
					key={palette.name}
					type='button'
					className={classes.paletteSwatch}
					// `color` drives the active ring (currentColor)
					style={{ backgroundColor: palette.accent, color: palette.accent }}
					title={palette.label}
					aria-label={`${palette.label} colors`}
					aria-pressed={palette.name === active.name}
					onClick={() => setPalette(palette.name)}
				/>
			))}
		</div>
	);
};
