/*
 * Colors used by the JSS styles. The themed ones point at CSS variables that
 * PaletteProvider sets from the active palette; edit the palettes in palettes.ts.
 */
export const colors = {
	Transparent: 'transparent',
	Black: '#000000',
	White: '#FFFFFF',
	Background: 'var(--color-background)',
	Accent: 'var(--color-accent)',
	AccentSoft: 'var(--color-accent-soft)',
	AccentDeep: 'var(--color-accent-deep)',
	/** Subtle borders (inputs, chips) */
	AccentLine: 'rgba(var(--color-accent-deep-rgb), 0.6)',
	/** Translucent accent used for hover washes and glows */
	AccentWash: 'rgba(var(--color-accent-deep-rgb), 0.2)',
	AccentGlow: 'rgba(var(--color-glow-rgb), 0.45)',
	/** Dark translucent fill behind cards and tags */
	Panel: 'rgba(0, 0, 0, 0.25)',
	/** Body copy and secondary text */
	TextSoft: 'rgba(255, 255, 255, 0.86)',
	TextMuted: 'rgba(255, 255, 255, 0.6)'
} as const;
