import type { Palette } from '../../theme/palettes';

/**
 * 16x16 pixel-art flying saucer, used for the favicon, the home page and the 404 page.
 * One character per pixel:
 * . empty, O outline, W dome, G dome glare, A hull, L lights, D underside
 */
export const UFO_PIXELS: string[] = [
	'................',
	'................',
	'................',
	'......OOOO......',
	'....OOWWWWOO....',
	'...OWGGWWWWWO...',
	'...OWGWWWWWWO...',
	'.OOAAAAAAAAAAOO.',
	'OAAAAAAAAAAAAAAO',
	'OAALAALAALAALAAO',
	'.ODDDDDDDDDDDDO.',
	'..OODDDDDDDDOO..',
	'....OOOOOOOO....',
	'................',
	'................',
	'................'
];

export type UfoPart = 'O' | 'W' | 'G' | 'A' | 'L' | 'D';

export interface UfoRect {
	x: number,
	y: number,
	width: number,
	part: UfoPart
}

/** Each row's runs of same-colored pixels, merged into rectangles */
export const UFO_RECTS: UfoRect[] = UFO_PIXELS.flatMap((row: string, y: number) => {
	const rects: UfoRect[] = [];
	let x: number = 0;
	while (x < row.length) {
		let end: number = x + 1;
		while (end < row.length && row[end] === row[x]) {
			end++;
		}
		if (row[x] !== '.') {
			rects.push({ x, y, width: end - x, part: row[x] as UfoPart });
		}
		x = end;
	}
	return rects;
});

const OUTLINE: string = '#0B0612';
const WHITE: string = '#FFFFFF';

/** White dome and lights, hull in the palette's colors, dark outline so it reads on light tab bars too */
export const ufoColors = (palette: Palette): Record<UfoPart, string> => ({
	O: OUTLINE,
	W: WHITE,
	G: palette.accent,
	A: palette.accentSoft,
	L: WHITE,
	D: palette.accentDeep
});

/** The same colors as CSS variables, so the inline SVG follows palette changes */
export const UFO_CSS_COLORS: Record<UfoPart, string> = {
	O: OUTLINE,
	W: WHITE,
	G: 'var(--color-accent)',
	A: 'var(--color-accent-soft)',
	L: WHITE,
	D: 'var(--color-accent-deep)'
};

/** A standalone square SVG, e.g. for the favicon */
export const ufoSvg = (colors: Record<UfoPart, string>): string => {
	const rects: string = UFO_RECTS
		.map((rect: UfoRect) => `<rect x="${rect.x}" y="${rect.y}" width="${rect.width}" height="1" fill="${colors[rect.part]}"/>`)
		.join('');
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges">${rects}</svg>`;
};
