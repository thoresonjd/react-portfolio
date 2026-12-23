import { makeStyles } from '@mui/styles';
import { colors } from '.';

/** Pixel font for headings, buttons and navigation */
const PIXEL: string = '\'press-start\', monospace';
/** Readable monospace for body copy and labels */
const MONO: string = '\'JetBrains Mono\', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';

/** Fills the element with the accent color from left to right on hover */
const fillOnHover = {
	backgroundColor: colors.Transparent,
	backgroundImage: `linear-gradient(${colors.Accent} 0 0)`,
	backgroundPosition: '0 50%',
	backgroundSize: '0 100%',
	backgroundRepeat: 'no-repeat',
	transition: 'color 0.3s, background-size 0.3s',
	'&:hover, &:focus-visible': {
		color: colors.Black,
		backgroundSize: '100% 100%'
	},
	'&:active': {
		color: colors.Black,
		backgroundSize: '100% 100%',
		backgroundImage: `linear-gradient(${colors.AccentDeep} 0 0)`
	}
};

/** Small uppercase spaced-out labels, chips and counters */
const monoLabel = {
	fontFamily: MONO,
	fontSize: '0.72rem',
	fontWeight: 500,
	letterSpacing: '0.18em',
	textTransform: 'uppercase' as const,
	lineHeight: 1.4
};

/** Pixel "HUD" corner brackets on the top-left and bottom-right of a box */
const hudCorners = {
	position: 'relative' as const,
	'&::before, &::after': {
		content: '""',
		position: 'absolute' as const,
		width: '12px',
		height: '12px',
		pointerEvents: 'none' as const,
		transition: 'width 0.25s ease, height 0.25s ease'
	},
	'&::before': {
		top: '-2px',
		left: '-2px',
		borderTop: `2px solid ${colors.Accent}`,
		borderLeft: `2px solid ${colors.Accent}`
	},
	'&::after': {
		right: '-2px',
		bottom: '-2px',
		borderRight: `2px solid ${colors.Accent}`,
		borderBottom: `2px solid ${colors.Accent}`
	}
};

/** Card surface: faint accent tint fading into the dark */
const surface = {
	border: `1px solid ${colors.AccentLine}`,
	background: `linear-gradient(180deg, ${colors.AccentWash}, rgba(0, 0, 0, 0.3))`
};

/**
 * A size that grows from `min` px on a 340px-wide screen to `max` px at 400px and wider.
 * The navbar's top row (logo, swatches, menu button) uses these so it shrinks smoothly on
 * narrow phones instead of wrapping the menu button onto a second line.
 */
const navFluid = (min: number, max: number): string => {
	const perPixel: number = (max - min) / 60;
	return `clamp(${min}px, calc(${min}px + (100vw - 340px) * ${perPixel.toFixed(4)}), ${max}px)`;
};

/** How much the HUD buttons' corners are cut off */
const CORNER_CUT: string = '12px';

/**
 * A background in `color` with the top-left and bottom-right corners cut off diagonally.
 * Drawn with gradients rather than clip-path, so drop-shadow glows and focus outlines still show.
 * `inset` shrinks the cuts, for an inner layer that sits inside a border.
 */
const cutCorners = (color: string, box: string = 'border-box', inset: string = '0px'): string => {
	const cut: string = `calc(${CORNER_CUT} - ${inset})`;
	return [
		`linear-gradient(135deg, transparent ${cut}, ${color} calc(${cut} + 0.5px)) left / 50.5% 100% no-repeat ${box}`,
		`linear-gradient(-45deg, transparent ${cut}, ${color} calc(${cut} + 0.5px)) right / 50.5% 100% no-repeat ${box}`
	].join(', ');
};

/** Type, layout and motion shared by the HUD buttons */
const ctaBase = {
	display: 'inline-flex',
	alignItems: 'center',
	justifyContent: 'center',
	gap: '0.7rem',
	fontFamily: MONO,
	fontSize: '0.8rem',
	fontWeight: 700,
	letterSpacing: '0.16em',
	lineHeight: 1.2,
	textTransform: 'uppercase' as const,
	textDecoration: 'none',
	transition: 'transform 0.2s ease, filter 0.2s ease, color 0.2s ease',
	'&:focus-visible': {
		outline: `2px solid ${colors.White}`,
		outlineOffset: '5px'
	},
	'&:hover $ctaArrow, &:focus-visible $ctaArrow': {
		transform: 'translateX(4px)'
	},
	'&:active': {
		transform: 'translateY(1px)',
		filter: 'none'
	}
};

/** Soft cone of light shining down from a UFO, cut to the given clip-path polygon */
const lightBeam = (shape: string) => ({
	position: 'absolute' as const,
	zIndex: -1,
	pointerEvents: 'none' as const,
	// Softens the cone's edges. It sits on the parent because a clip-path would cut a blur on the same element sharp again
	filter: 'blur(8px)',
	'&::before': {
		content: '""',
		position: 'absolute' as const,
		inset: 0,
		clipPath: shape,
		background: 'linear-gradient(180deg, rgba(var(--color-glow-rgb), 0.45), rgba(var(--color-glow-rgb), 0.16) 55%, rgba(var(--color-glow-rgb), 0))'
	}
});

export const useStyles: any = makeStyles(() => ({

	/*** Navbar ***/

	navbar: {
		boxShadow: 'none !important',
		transition: 'all 0.3s ease-out 0s !important',
		padding: '1rem 2rem !important',
		'@media (max-width: 420px)': {
			padding: '1rem 0.25rem !important'
		}
	},
	// The logo, swatches and menu button shrink together on narrow phones (see navFluid)
	brand: {
		height: `${navFluid(50, 60)} !important`
	},
	brandLink: {
		marginRight: `${navFluid(8, 16)} !important`
	},
	// Sits between the logo and the menu button on phones, at the far right on desktop
	paletteSwitcher: {
		display: 'flex',
		alignItems: 'center',
		gap: navFluid(7, 10),
		marginLeft: 'auto',
		marginRight: navFluid(6, 12),
		'@media (min-width: 992px)': {
			order: 3,
			marginLeft: '1rem',
			marginRight: 0
		}
	},
	paletteSwatch: {
		width: '14px',
		height: '14px',
		padding: 0,
		border: '2px solid rgba(0, 0, 0, 0.55)',
		borderRadius: 0,
		outline: '2px solid transparent',
		outlineOffset: '3px',
		transition: 'transform 0.15s ease, outline-color 0.15s ease',
		'&:hover': {
			transform: 'scale(1.25)'
		},
		'&[aria-pressed="true"], &:focus-visible': {
			outlineColor: 'currentColor'
		}
	},
	navbarToggler: {
		position: 'relative',
		margin: 'auto 0',
		borderColor: colors.Transparent,
		backgroundColor: colors.Transparent,
		padding: `0.25rem ${navFluid(6, 12)} !important`,
		'&:focus, &:active': {
			outline: '0 !important',
			boxShadow: 'none !important'
		},
		'& span': {
			display: 'block !important',
			backgroundColor: `${colors.Accent} !important`,
			height: '4px !important',
			width: '27px !important',
			marginTop: '5px !important',
			marginBottom: '5px !important',
			transform: 'rotate(0deg) !important',
			transition: 'transform 0.35s ease-in-out !important',
			left: '0 !important',
			opacity: '1 !important'
		},
		'&:not(.collapsed) span': {
			'&:nth-child(1)': {
				transform: 'translateY(4.5px) rotate(135deg) !important'
			},
			'&:nth-child(2)': {
				transform: 'translateY(-4.5px) rotate(-135deg) !important'
			}
		}
	},
	button: {
		...fillOnHover,
		display: 'inline-block',
		textTransform: 'lowercase',
		fontFamily: `${PIXEL} !important`,
		fontSize: '1rem',
		color: colors.Accent,
		border: 'none',
		padding: '5px 10px',
		// Current page
		'.active > &': {
			color: colors.Black,
			backgroundSize: '100% 100%'
		}
	},

	/*** Shared page layout ***/

	page: {
		width: '100%',
		maxWidth: '1120px',
		margin: '0 auto',
		padding: '0 clamp(1.25rem, 5vw, 3rem) clamp(3rem, 8vh, 5rem)',
		boxSizing: 'border-box'
	},
	// A page that fills exactly the space between the navbar and footer (no scrolling when it fits)
	screenPage: {
		flex: '1 1 auto',
		display: 'flex',
		flexDirection: 'column',
		paddingBottom: 0
	},
	pageHeader: {
		textAlign: 'center',
		padding: 'clamp(1.5rem, 5vh, 3.5rem) 0 0',
		marginBottom: 'clamp(2.5rem, 6vh, 4rem)'
	},
	// Visually hidden but still read by screen readers
	srOnly: {
		position: 'absolute',
		width: '1px',
		height: '1px',
		padding: 0,
		margin: '-1px',
		overflow: 'hidden',
		clip: 'rect(0, 0, 0, 0)',
		whiteSpace: 'nowrap',
		border: 0
	},
	pageTitle: {
		color: colors.Accent,
		fontFamily: `${PIXEL} !important`,
		fontSize: 'clamp(1.6rem, 5vw, 2.6rem) !important',
		textTransform: 'lowercase',
		lineHeight: '1.25 !important',
		textShadow: `0 0 24px ${colors.AccentGlow}`,
		margin: '1.5rem 0 1.25rem !important'
	},
	pageIntro: {
		maxWidth: '600px',
		margin: '0 auto !important'
	},
	section: {
		marginTop: 'clamp(4rem, 12vh, 7rem)'
	},
	sectionHeader: {
		display: 'flex',
		flexWrap: 'wrap',
		alignItems: 'baseline',
		justifyContent: 'space-between',
		gap: '0.5rem 1.5rem',
		paddingBottom: '1rem',
		marginBottom: '2rem',
		borderBottom: `1px dashed ${colors.AccentLine}`
	},
	sectionTitle: {
		fontFamily: `${PIXEL} !important`,
		fontSize: 'clamp(0.95rem, 2.4vw, 1.2rem) !important',
		textTransform: 'lowercase',
		color: colors.Accent,
		margin: '0 !important'
	},
	muted: {
		...monoLabel,
		color: colors.TextMuted
	},
	bodyText: {
		fontFamily: `${MONO} !important`,
		fontSize: 'clamp(0.9rem, 1.4vw, 0.98rem) !important',
		lineHeight: '1.75 !important',
		color: colors.TextSoft
	},
	cardGrid: {
		display: 'grid',
		gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))',
		gap: 'clamp(1rem, 2.5vw, 1.75rem)'
	},
	card: {
		...hudCorners,
		...surface,
		display: 'flex',
		flexDirection: 'column',
		gap: '1rem',
		padding: 'clamp(1.4rem, 3vw, 1.9rem)',
		transition: 'transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease',
		'&:hover': {
			transform: 'translateY(-4px)',
			borderColor: colors.Accent,
			boxShadow: `0 12px 32px rgba(0, 0, 0, 0.35), 0 0 24px ${colors.AccentGlow}`
		},
		'&:hover::before, &:hover::after': {
			width: '20px',
			height: '20px'
		}
	},
	itemHeader: {
		fontFamily: `${PIXEL} !important`,
		fontSize: 'clamp(0.85rem, 1.6vw, 0.95rem) !important',
		lineHeight: '1.55 !important',
		color: colors.White,
		margin: '0 !important'
	},
	panel: {
		...hudCorners,
		...surface,
		padding: 'clamp(1.4rem, 4vw, 2.25rem)'
	},
	// Solid button with two corners cut off, HUD style; the page's main action
	ctaPrimary: {
		...ctaBase,
		position: 'relative',
		overflow: 'hidden',
		color: colors.Black,
		background: cutCorners(colors.Accent),
		border: 'none',
		padding: '1.05rem 1.6rem',
		// A streak of light runs across it every few seconds
		'&::after': {
			content: '""',
			position: 'absolute',
			inset: 0,
			pointerEvents: 'none',
			background: 'linear-gradient(105deg, transparent 35%, rgba(255, 255, 255, 0.55) 50%, transparent 65%)',
			// Keeps the streak out of the cut-off corners
			WebkitMask: cutCorners('#000'),
			mask: cutCorners('#000'),
			transform: 'translateX(-100%)',
			animation: '$sheen 6s ease-in-out 2s infinite'
		},
		'&:hover, &:focus-visible': {
			color: colors.Black,
			textDecoration: 'none',
			transform: 'translateY(-2px)',
			filter: `drop-shadow(0 0 14px ${colors.AccentGlow})`
		}
	},
	// Outlined partner to ctaPrimary, with the same cut corners
	ctaSecondary: {
		...ctaBase,
		color: colors.Accent,
		// The border is drawn by the background's outer layers showing through this transparent one
		border: '1px solid transparent',
		padding: 'calc(1.05rem - 1px) calc(1.6rem - 1px)',
		background: `${cutCorners(colors.Background, 'padding-box', '0.41px')}, ${cutCorners(colors.AccentLine)}`,
		'&:hover, &:focus-visible': {
			color: colors.White,
			textDecoration: 'none',
			transform: 'translateY(-2px)',
			background: `${cutCorners('color-mix(in srgb, var(--color-accent-deep) 22%, var(--color-background))', 'padding-box', '0.41px')}, ${cutCorners(colors.Accent)}`,
			filter: `drop-shadow(0 0 12px ${colors.AccentGlow})`
		}
	},
	'@keyframes sheen': {
		'0%': {
			transform: 'translateX(-100%)'
		},
		'25%, 100%': {
			transform: 'translateX(100%)'
		}
	},
	ctaArrow: {
		fontSize: '1.15em !important',
		transition: 'transform 0.2s ease'
	},
	ctaBlock: {
		width: '100%',
		justifyContent: 'center'
	},
	// Small text link with an arrow that slides on hover
	arrowLink: {
		...monoLabel,
		display: 'inline-flex',
		alignItems: 'center',
		gap: '0.4rem',
		color: colors.Accent,
		textDecoration: 'none',
		'&:hover, &:focus-visible': {
			color: colors.White,
			textDecoration: 'none'
		},
		'&:hover $ctaArrow, &:focus-visible $ctaArrow': {
			transform: 'translateX(4px)'
		}
	},
	iconButton: {
		display: 'inline-flex',
		alignItems: 'center',
		justifyContent: 'center',
		width: '2.5rem',
		height: '2.5rem',
		padding: '0.55rem',
		border: `1px solid ${colors.AccentLine}`,
		backgroundColor: colors.Panel,
		transition: 'background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease',
		'&:hover, &:focus-visible': {
			backgroundColor: colors.AccentWash,
			borderColor: colors.Accent,
			boxShadow: `0 0 14px ${colors.AccentGlow}`,
			transform: 'translateY(-2px)'
		}
	},
	iconButtonImage: {
		display: 'block',
		width: '100%',
		height: '100%'
	},

	/*** Home ***/

	// Holds the planet behind the content (isolated so its z-index: -1 stays in front of the stars)
	homeScreen: {
		position: 'relative',
		isolation: 'isolate'
	},
	homeContainer: {
		flex: '1 1 auto',
		display: 'flex',
		alignItems: 'center',
		// The bottom padding keeps the hero centered in the sky above the planet
		padding: 'clamp(0.75rem, 3vh, 2rem) 0 clamp(3rem, 9vh, 6rem)'
	},
	// The name, with room above it for the UFO's flight path (see HeroName.tsx)
	heroName: {
		// Shrinks on short screens too, so the hero fits one screen on laptops
		'--ufo-size': 'clamp(52px, 11vmin, 96px)',
		position: 'relative',
		width: '100%',
		paddingTop: 'calc(var(--ufo-size) * 0.9)'
	},
	heroWord: {
		display: 'inline-block',
		whiteSpace: 'nowrap'
	},
	heroLetter: {
		display: 'inline-block'
	},
	// Before the UFO has beamed the name down
	heroNamePending: {
		'& $heroLetter': {
			opacity: 0
		}
	},
	// Screen-wide, so the UFO can fly in from the edges; clipped sideways so it never adds a horizontal scroll
	flightLayer: {
		position: 'absolute',
		top: 0,
		bottom: 0,
		left: '50%',
		width: '100vw',
		marginLeft: '-50vw',
		overflowX: 'clip',
		pointerEvents: 'none',
		zIndex: 2
	},
	flyer: {
		position: 'absolute',
		top: 0,
		left: 0,
		zIndex: 0,
		width: 'var(--ufo-size)',
		visibility: 'hidden'
	},
	flyerSaucer: {
		display: 'block',
		width: '100%',
		height: 'auto',
		filter: `drop-shadow(0 0 12px ${colors.AccentGlow})`,
		animation: '$hover 1.6s ease-in-out infinite'
	},
	'@keyframes hover': {
		'0%, 100%': {
			transform: 'translateY(-3px)'
		},
		'50%': {
			transform: 'translateY(3px)'
		}
	},
	// Size and shape are set from HeroName.tsx for each trip; rings of light run along it
	tractorBeam: {
		position: 'absolute',
		top: '72%',
		left: 0,
		zIndex: -1,
		opacity: 0,
		transform: 'scaleY(0)',
		transformOrigin: '50% 0',
		pointerEvents: 'none',
		backgroundImage: [
			'linear-gradient(180deg, transparent 0 7px, rgba(255, 255, 255, 0.22) 7px 10px)',
			'linear-gradient(180deg, rgba(var(--color-glow-rgb), 0.6), rgba(var(--color-glow-rgb), 0.12))'
		].join(', '),
		backgroundSize: '100% 10px, 100% 100%',
		animation: '$beamRings 0.45s linear infinite'
	},
	'@keyframes beamRings': {
		from: {
			backgroundPosition: '0 0, 0 0'
		},
		to: {
			backgroundPosition: '0 10px, 0 0'
		}
	},
	'@keyframes beam': {
		'0%, 100%': {
			opacity: 0.7
		},
		'50%': {
			opacity: 1
		}
	},
	// Hidden until the UFO has beamed the name down, then fades up (each item sets its own delay)
	homeReveal: {
		opacity: 0,
		transform: 'translateY(10px)',
		transition: 'opacity 0.6s ease, transform 0.6s ease',
		'[data-ready="true"] &': {
			opacity: 1,
			transform: 'none'
		}
	},
	homeTagline: {
		fontFamily: MONO,
		fontSize: 'clamp(0.78rem, 1.5vw, 0.95rem)',
		fontWeight: 500,
		letterSpacing: 'clamp(0.16em, 0.6vw, 0.3em)',
		lineHeight: 1.7,
		textTransform: 'uppercase',
		color: colors.TextSoft,
		maxWidth: '38rem',
		margin: 'clamp(1rem, 3vh, 1.75rem) 0 clamp(1.75rem, 5vh, 2.75rem)'
	},
	// Lights up while the pointer is on it (the letters under it scramble, see useDecode.ts)
	homeTaglineText: {
		cursor: 'default',
		transition: 'color 0.3s ease, text-shadow 0.3s ease',
		'&:hover': {
			color: colors.Accent,
			textShadow: `0 0 12px ${colors.AccentGlow}`
		}
	},
	homeActions: {
		display: 'flex',
		flexWrap: 'wrap',
		justifyContent: 'center',
		gap: '1rem',
		// Stacked full width on phones
		'@media (max-width: 480px)': {
			flexDirection: 'column',
			alignSelf: 'stretch',
			'& > *': {
				width: '100%'
			}
		}
	},
	// A planet's glowing horizon along the bottom of the screen, under the UFO's patrol
	homePlanet: {
		position: 'absolute',
		bottom: 0,
		left: '50%',
		width: '100vw',
		marginLeft: '-50vw',
		height: 'clamp(80px, 15vh, 160px)',
		overflow: 'hidden',
		pointerEvents: 'none',
		zIndex: -1,
		// Atmosphere
		'&::before': {
			content: '""',
			position: 'absolute',
			inset: 0,
			background: 'radial-gradient(ellipse 60% 90% at 50% 100%, rgba(var(--color-glow-rgb), 0.32), transparent 70%)',
			animation: '$atmosphere 7s ease-in-out infinite'
		},
		// The planet: a huge circle whose top edge is the horizon, lit along its rim
		'&::after': {
			content: '""',
			position: 'absolute',
			top: '48%',
			left: '50%',
			width: '400vw',
			aspectRatio: '1 / 1',
			transform: 'translateX(-50%)',
			borderRadius: '50%',
			background: 'radial-gradient(circle at 50% 0%, rgba(var(--color-glow-rgb), 0.3), var(--color-background) 6%)',
			boxShadow: [
				'0 0 0 1px rgba(var(--color-glow-rgb), 0.7)',
				'0 -4px 30px rgba(var(--color-glow-rgb), 0.5)',
				'inset 0 14px 40px rgba(var(--color-glow-rgb), 0.22)'
			].join(', ')
		}
	},
	'@keyframes atmosphere': {
		'0%, 100%': {
			opacity: 0.75
		},
		'50%': {
			opacity: 1
		}
	},

	/*** Services ***/

	cardTop: {
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'space-between'
	},
	cardIconBox: {
		display: 'grid',
		placeItems: 'center',
		width: '3rem',
		height: '3rem',
		border: `1px solid ${colors.AccentLine}`,
		backgroundColor: colors.AccentWash,
		'& svg': {
			color: colors.Accent,
			fontSize: '1.6rem'
		}
	},
	featureList: {
		listStyle: 'none',
		margin: 0,
		padding: 0,
		display: 'grid',
		gap: '0.5rem',
		fontFamily: MONO,
		fontSize: '0.85rem',
		lineHeight: 1.5,
		color: colors.TextSoft,
		'& li': {
			display: 'flex',
			gap: '0.6rem'
		},
		'& li::before': {
			content: '"▸"',
			color: colors.Accent
		}
	},
	cardFooter: {
		display: 'flex',
		flexWrap: 'wrap',
		alignItems: 'center',
		justifyContent: 'space-between',
		gap: '0.75rem',
		marginTop: 'auto',
		paddingTop: '1.1rem',
		borderTop: `1px dashed ${colors.AccentLine}`
	},
	price: {
		fontFamily: MONO,
		fontSize: '0.95rem',
		fontWeight: 700,
		color: colors.White
	},
	processGrid: {
		display: 'grid',
		gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
		gap: 'clamp(1.5rem, 4vw, 2.5rem)',
		listStyle: 'none',
		margin: 0,
		padding: 0
	},
	processStep: {
		display: 'grid',
		gap: '0.85rem',
		alignContent: 'start'
	},
	stepNumber: {
		fontFamily: PIXEL,
		fontSize: 'clamp(1.5rem, 4vw, 2.1rem)',
		color: colors.Accent,
		textShadow: `0 0 18px ${colors.AccentGlow}`
	},
	ctaBand: {
		...hudCorners,
		display: 'flex',
		flexWrap: 'wrap',
		alignItems: 'center',
		justifyContent: 'space-between',
		gap: '1.5rem 2.5rem',
		padding: 'clamp(1.75rem, 5vw, 3rem)',
		border: `1px solid ${colors.Accent}`,
		background: `radial-gradient(circle at 0% 0%, rgba(var(--color-glow-rgb), 0.28), transparent 60%), ${colors.Panel}`,
		boxShadow: '0 0 40px rgba(var(--color-glow-rgb), 0.15)'
	},
	ctaBandText: {
		flex: '1 1 320px',
		display: 'grid',
		gap: '0.85rem'
	},

	/*** Projects ***/

	projectGrid: {
		display: 'grid',
		gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))',
		gap: 'clamp(1.25rem, 3vw, 2rem)'
	},
	projectCard: {
		padding: '0 !important',
		gap: '0 !important',
		overflow: 'hidden'
	},
	// The first project spans the row, with the cover beside the text on wide screens
	projectFeatured: {
		gridColumn: '1 / -1',
		'@media (min-width: 900px)': {
			display: 'grid !important',
			gridTemplateColumns: '1.15fr 1fr',
			'& $projectCover': {
				aspectRatio: 'auto',
				minHeight: '320px',
				borderBottom: 'none',
				borderRight: `1px solid ${colors.AccentLine}`
			}
		}
	},
	projectCover: {
		position: 'relative',
		flexShrink: 0,
		display: 'grid',
		placeItems: 'center',
		aspectRatio: '16 / 9',
		overflow: 'hidden',
		borderBottom: `1px solid ${colors.AccentLine}`,
		background: [
			'radial-gradient(circle at 50% 55%, rgba(var(--color-glow-rgb), 0.35), transparent 62%)',
			'linear-gradient(rgba(var(--color-accent-deep-rgb), 0.22) 1px, transparent 1px) 0 0 / 22px 22px',
			'linear-gradient(90deg, rgba(var(--color-accent-deep-rgb), 0.22) 1px, transparent 1px) 0 0 / 22px 22px',
			'rgba(0, 0, 0, 0.45)'
		].join(', '),
		'& > svg': {
			fontSize: 'clamp(3.5rem, 8vw, 5rem)',
			color: colors.Accent,
			filter: `drop-shadow(0 0 18px ${colors.AccentGlow})`,
			transition: 'transform 0.4s ease'
		},
		'$projectCard:hover & > svg': {
			transform: 'scale(1.1) rotate(-4deg)'
		}
	},
	projectImage: {
		position: 'absolute',
		inset: 0,
		width: '100%',
		height: '100%',
		objectFit: 'cover'
	},
	coverLabel: {
		...monoLabel,
		position: 'absolute',
		top: '1rem',
		left: '1rem',
		padding: '0.35rem 0.7rem',
		color: colors.White,
		backgroundColor: 'rgba(0, 0, 0, 0.55)',
		border: `1px solid ${colors.AccentLine}`
	},
	projectBody: {
		display: 'flex',
		flexDirection: 'column',
		gap: '0.95rem',
		flex: '1 1 auto',
		padding: 'clamp(1.4rem, 3vw, 1.9rem)'
	},
	projectResult: {
		display: 'flex',
		gap: '0.6rem',
		fontFamily: `${MONO} !important`,
		fontSize: '0.85rem !important',
		lineHeight: '1.5 !important',
		color: colors.White,
		margin: '0 !important',
		padding: '0.65rem 0.85rem',
		backgroundColor: colors.AccentWash,
		borderLeft: `2px solid ${colors.Accent}`,
		'&::before': {
			content: '"▲"',
			color: colors.Accent
		}
	},
	projectTags: {
		display: 'flex',
		flexWrap: 'wrap',
		gap: '0.5rem'
	},
	projectTag: {
		display: 'inline-flex',
		alignItems: 'center',
		padding: '0.35rem 0.65rem',
		border: `1px solid ${colors.AccentLine}`,
		backgroundColor: colors.Panel,
		fontFamily: MONO,
		fontSize: '0.75rem',
		color: colors.TextSoft,
		lineHeight: 1.2,
		cursor: 'default',
		userSelect: 'none',
		willChange: 'transform',
		transition: 'transform 0.2s ease-out, border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease',
		'&:hover': {
			borderColor: colors.Accent,
			backgroundColor: colors.AccentWash,
			boxShadow: `0 0 14px ${colors.AccentGlow}`
		}
	},
	projectLinks: {
		display: 'flex',
		flexWrap: 'wrap',
		alignItems: 'center',
		gap: '0.6rem 1.25rem',
		marginTop: 'auto',
		paddingTop: '1rem',
		borderTop: `1px dashed ${colors.AccentLine}`
	},

	/*** Contact ***/

	// One centred column: the alien, then the form, which is the main thing on the page
	contactPage: {
		display: 'flex',
		flexDirection: 'column',
		alignItems: 'center',
		paddingTop: 'clamp(1.5rem, 5vh, 3.5rem)'
	},
	contactAvatar: {
		width: 'clamp(150px, 40vw, 210px) !important',
		height: 'clamp(150px, 40vw, 210px) !important',
		marginBottom: 'clamp(2rem, 5vh, 3rem)',
		backgroundColor: `${colors.Panel} !important`,
		boxShadow: `0 0 0 2px ${colors.Accent}, 0 0 0 8px rgba(var(--color-accent-deep-rgb), 0.25), 0 0 48px ${colors.AccentGlow}`,
		animation: '$float 6s ease-in-out infinite'
	},
	contactMain: {
		width: '100%',
		maxWidth: '560px'
	},
	contactAside: {
		fontFamily: `${MONO} !important`,
		fontSize: '0.85rem !important',
		textAlign: 'center',
		color: colors.TextMuted,
		margin: '1.75rem 0 0 !important',
		'& a': {
			color: colors.Accent,
			fontWeight: 700,
			textDecoration: 'none',
			borderBottom: `1px solid ${colors.AccentLine}`,
			transition: 'border-color 0.2s ease'
		},
		'& a:hover, & a:focus-visible': {
			color: colors.Accent,
			borderBottomColor: colors.Accent
		}
	},
	formTop: {
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'space-between',
		marginBottom: '1.75rem'
	},
	progress: {
		display: 'flex',
		alignItems: 'center',
		gap: '6px'
	},
	progressStep: {
		width: '8px',
		height: '6px',
		backgroundColor: colors.Accent,
		opacity: 0.3,
		transition: 'width 0.3s ease, opacity 0.3s ease'
	},
	progressStepOn: {
		width: '30px',
		opacity: 1
	},
	monoLabel: {
		...monoLabel,
		color: colors.Accent
	},
	formStep: {
		animation: '$stepIn 0.35s ease-out'
	},
	'@keyframes stepIn': {
		from: {
			opacity: 0,
			transform: 'translateX(12px)'
		},
		to: {
			opacity: 1,
			transform: 'none'
		}
	},
	fieldLabel: {
		...monoLabel,
		display: 'block',
		color: colors.Accent,
		marginBottom: '0.85rem'
	},
	field: {
		display: 'block',
		width: '100%',
		boxSizing: 'border-box',
		padding: '0.95rem 1rem',
		fontFamily: MONO,
		fontSize: '1rem',
		lineHeight: 1.6,
		color: colors.White,
		backgroundColor: 'rgba(0, 0, 0, 0.35)',
		border: `1px solid ${colors.AccentLine}`,
		borderRadius: 0,
		outline: 'none',
		resize: 'vertical',
		transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
		'&::placeholder': {
			color: 'rgba(255, 255, 255, 0.35)'
		},
		'&:focus': {
			borderColor: colors.Accent,
			boxShadow: `0 0 0 3px rgba(var(--color-glow-rgb), 0.2), 0 0 18px ${colors.AccentGlow}`
		}
	},
	topicGrid: {
		display: 'flex',
		flexWrap: 'wrap',
		gap: '0.6rem'
	},
	topicOption: {
		padding: '0.6rem 0.9rem',
		fontFamily: MONO,
		fontSize: '0.85rem',
		color: colors.White,
		backgroundColor: 'rgba(0, 0, 0, 0.35)',
		border: `1px solid ${colors.AccentLine}`,
		transition: 'background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease',
		'&:hover, &:focus-visible': {
			borderColor: colors.Accent,
			backgroundColor: colors.AccentWash,
			outline: 'none'
		},
		'&[aria-pressed="true"]': {
			color: colors.Black,
			backgroundColor: colors.Accent,
			borderColor: colors.Accent
		}
	},
	fieldError: {
		...monoLabel,
		color: colors.AccentSoft,
		margin: '0.85rem 0 0 !important'
	},
	formActions: {
		display: 'flex',
		flexDirection: 'column',
		alignItems: 'center',
		gap: '1rem',
		marginTop: '1.75rem'
	},
	textAction: {
		...monoLabel,
		color: colors.Accent,
		background: 'none',
		border: 'none',
		padding: '0.25rem',
		opacity: 0.8,
		'&:hover, &:focus-visible': {
			opacity: 1,
			textDecoration: 'underline'
		}
	},
	formDone: {
		textAlign: 'center',
		'& > p': {
			marginBottom: '1.25rem !important'
		}
	},

	/*** Footer ***/

	footer: {
		borderTop: `1px solid ${colors.AccentLine}`,
		backgroundColor: 'rgba(0, 0, 0, 0.25)'
	},
	footerInner: {
		display: 'flex',
		flexWrap: 'wrap',
		alignItems: 'center',
		justifyContent: 'space-between',
		gap: '0.75rem 1.5rem',
		maxWidth: '1120px',
		margin: '0 auto',
		padding: '1.5rem clamp(1.25rem, 5vw, 3rem)',
		boxSizing: 'border-box',
		'@media (max-width: 600px)': {
			justifyContent: 'center',
			textAlign: 'center'
		}
	},
	footerLinks: {
		display: 'flex',
		flexWrap: 'wrap',
		justifyContent: 'center',
		gap: '0.6rem'
	},
	// A slightly smaller iconButton for the footer row
	footerIcon: {
		width: '2.25rem',
		height: '2.25rem',
		padding: '0.5rem'
	},

	/*** Overlay scrollbar (drawn over the page, takes no layout width) ***/

	scrollTrack: {
		position: 'fixed',
		top: 0,
		right: 0,
		bottom: 0,
		width: '14px',
		// Below the CRT scanlines (z-index 100) so it gets the same effect; they ignore pointer events
		zIndex: 99,
		touchAction: 'none',
		'&:hover $scrollThumb, &[data-active="true"] $scrollThumb': {
			opacity: 1
		},
		'&:hover $scrollThumb, &[data-dragging="true"] $scrollThumb': {
			width: '9px',
			backgroundColor: colors.Accent
		}
	},
	scrollThumb: {
		position: 'absolute',
		top: 0,
		right: '3px',
		width: '6px',
		minHeight: '32px',
		borderRadius: '2px',
		backgroundColor: colors.AccentDeep,
		boxShadow: `0 0 10px ${colors.AccentGlow}`,
		opacity: 0.55,
		willChange: 'transform',
		transition: 'opacity 0.3s ease, width 0.15s ease, background-color 0.15s ease'
	},

	/*** 404 ***/

	notFound: {
		flex: '1 1 auto',
		display: 'flex',
		flexDirection: 'column',
		alignItems: 'center',
		justifyContent: 'center',
		textAlign: 'center',
		padding: 'clamp(1rem, 4vh, 2rem) 0'
	},
	notFoundUfo: {
		position: 'relative',
		width: 'clamp(96px, min(22vw, 20vh), 200px)',
		marginBottom: 'clamp(2rem, 9vh, 7rem)',
		animation: '$drift 7s ease-in-out infinite',
		'& svg': {
			display: 'block',
			width: '100%',
			height: 'auto',
			filter: `drop-shadow(0 0 16px ${colors.AccentGlow})`
		}
	},
	notFoundBeam: {
		...lightBeam('polygon(40% 0, 60% 0, 100% 100%, 0 100%)'),
		top: '78%',
		left: '50%',
		width: '180%',
		height: 'clamp(70px, 14vh, 150px)',
		transform: 'translateX(-50%)',
		animation: '$beam 5s ease-in-out infinite'
	},
	'@keyframes drift': {
		'0%, 100%': {
			transform: 'translate(-12px, -6px) rotate(-4deg)'
		},
		'50%': {
			transform: 'translate(12px, 6px) rotate(4deg)'
		}
	},
	notFoundCode: {
		fontFamily: PIXEL,
		fontSize: 'clamp(2.5rem, min(12vw, 12vh), 5.5rem)',
		color: colors.Accent,
		textShadow: `0 0 30px ${colors.AccentGlow}`,
		margin: 0
	},
	notFoundText: {
		maxWidth: '440px',
		margin: 'clamp(0.75rem, 2vh, 1.25rem) auto clamp(1.5rem, 4vh, 2.5rem) !important'
	},

	/*** Shared animation ***/

	'@keyframes float': {
		'0%, 100%': {
			transform: 'translateY(-6px)'
		},
		'50%': {
			transform: 'translateY(6px)'
		}
	}
}));
