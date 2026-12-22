import React, { createContext, useContext, useLayoutEffect, useMemo, useState } from 'react';
import { ThemeProvider } from '@mui/material';
import { Palette, palettes } from './palettes';
import { createAppTheme } from './theme';
import { ufoColors, ufoSvg } from '../components/Ufo/pixels';

const STORAGE_KEY: string = 'palette';

interface PaletteContextValue {
	palette: Palette,
	palettes: Palette[],
	setPalette: (name: string) => void
}

const PaletteContext = createContext<PaletteContextValue>({
	palette: palettes[0],
	palettes,
	setPalette: () => undefined
});

const findPalette = (name: string | null): Palette =>
	palettes.find((palette: Palette) => palette.name === name) || palettes[0];

const readSavedName = (): string | null => {
	try {
		return window.localStorage.getItem(STORAGE_KEY);
	} catch {
		return null;
	}
};

const saveName = (name: string): void => {
	try {
		window.localStorage.setItem(STORAGE_KEY, name);
	} catch {
		// Storage can be blocked (private mode, disabled cookies); the choice just won't persist
	}
};

/** "#a855f7" -> "168, 85, 247", for use inside rgba() */
const toRgbChannels = (hex: string): string => {
	const value: number = parseInt(hex.replace('#', ''), 16);
	return `${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255}`;
};

/** Writes the palette to the CSS variables that App.css and the JSS styles read, and recolors the favicon */
const applyPalette = (palette: Palette): void => {
	const root: HTMLElement = document.documentElement;
	const vars: Record<string, string> = {
		'--color-background': palette.background,
		'--color-background-rgb': toRgbChannels(palette.background),
		'--color-accent': palette.accent,
		'--color-accent-soft': palette.accentSoft,
		'--color-accent-deep': palette.accentDeep,
		'--color-accent-deep-rgb': toRgbChannels(palette.accentDeep),
		'--color-glow': palette.glow,
		'--color-glow-rgb': toRgbChannels(palette.glow),
		'--image-hue-shift': `${palette.imageHueShift}deg`
	};
	Object.entries(vars).forEach(([key, value]: [string, string]) => root.style.setProperty(key, value));
	root.dataset.palette = palette.name;
	document.querySelector('meta[name="theme-color"]')?.setAttribute('content', palette.background);

	const favicon: HTMLLinkElement | null = document.querySelector('link[rel="icon"][type="image/svg+xml"]');
	if (favicon) {
		favicon.href = `data:image/svg+xml,${encodeURIComponent(ufoSvg(ufoColors(palette)))}`;
	}
};

interface Props {
	children: React.ReactNode
}

export const PaletteProvider: React.FC<Props> = ({ children }: Props): JSX.Element => {
	const [palette, setPalette] = useState<Palette>(() => findPalette(readSavedName()));

	// Layout effect so the colors are in place before the first paint
	useLayoutEffect(() => {
		applyPalette(palette);
	}, [palette]);

	const value: PaletteContextValue = useMemo(() => ({
		palette,
		palettes,
		setPalette: (name: string): void => {
			const next: Palette = findPalette(name);
			saveName(next.name);
			setPalette(next);
		}
	}), [palette]);

	const theme = useMemo(() => createAppTheme(palette), [palette]);

	return (
		<PaletteContext.Provider value={value}>
			<ThemeProvider theme={theme}>
				{children}
			</ThemeProvider>
		</PaletteContext.Provider>
	);
};

export const usePalette = (): PaletteContextValue => useContext(PaletteContext);
