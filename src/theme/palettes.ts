export interface Palette {
	/** Saved in the visitor's browser; keep it stable once published */
	name: string,
	/** Shown as the swatch's tooltip */
	label: string,
	/** Page backdrop */
	background: string,
	/** Main text accent (headings, borders, nav) */
	accent: string,
	/** Secondary glitch color */
	accentSoft: string,
	/** Pressed/active states, scrollbar */
	accentDeep: string,
	/** Glows and CRT scanline tint */
	glow: string,
	/** Colored background particles (the rest are white) */
	particle: string,
	/**
	 * How far to rotate the hue of the purple artwork (logo, profile picture) so it matches.
	 * 0 for the original purple; if you swap in your own artwork, set these to suit it.
	 */
	imageHueShift: number
}

/**
 * Color themes visitors can pick from in the top right of the navbar.
 * The first one is the default. Leave a single palette to hide the switcher.
 */
export const palettes: Palette[] = [
	{
		name: 'violet',
		label: 'Violet',
		background: '#1a0a2e',
		accent: '#D8B4FE',
		accentSoft: '#C084FC',
		accentDeep: '#9333EA',
		glow: '#A855F7',
		particle: '#FF00FF',
		imageHueShift: 0
	},
	{
		name: 'phosphor',
		label: 'Phosphor green',
		background: '#03140B',
		accent: '#86EFAC',
		accentSoft: '#4ADE80',
		accentDeep: '#16A34A',
		glow: '#22C55E',
		particle: '#39FF14',
		imageHueShift: -128
	},
	{
		name: 'amber',
		label: 'Amber',
		background: '#1C1003',
		accent: '#FCD34D',
		accentSoft: '#FBBF24',
		accentDeep: '#D97706',
		glow: '#F59E0B',
		particle: '#FFB000',
		imageHueShift: 135
	},
	{
		name: 'ice',
		label: 'Ice blue',
		background: '#031820',
		accent: '#A5F3FC',
		accentSoft: '#67E8F9',
		accentDeep: '#0891B2',
		glow: '#06B6D4',
		particle: '#00E5FF',
		imageHueShift: -82
	},
	{
		name: 'rose',
		label: 'Rose',
		background: '#1F0510',
		accent: '#FDA4AF',
		accentSoft: '#FB7185',
		accentDeep: '#E11D48',
		glow: '#F43F5E',
		particle: '#FF2D6F',
		imageHueShift: 80
	}
];
