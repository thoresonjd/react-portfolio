import React, { useEffect, useMemo, useRef, useState } from 'react';
import Ufo from '../Ufo';
import { useStyles } from '../../theme';

interface Props {
	name: string,
	/** Called once the name is fully on screen (right away when the intro is skipped) */
	onReady?: () => void
}

interface Box {
	left: number,
	top: number,
	bottom: number,
	width: number,
	height: number,
	centerX: number
}

interface Geometry {
	layerWidth: number,
	ufoWidth: number,
	ufoHeight: number,
	/** The saucer's top edge while it flies over the name */
	laneY: number,
	nameBottom: number,
	letters: Box[]
}

/** The saucer's viewBox is 16 x 10 */
const UFO_ASPECT: number = 10 / 16;
/** Where the beam leaves the saucer, as a fraction of its height (hidden behind the hull) */
const BEAM_TOP: number = 0.72;
/** Seconds between visits, picked at random in this range */
const VISIT_DELAY_MS: [number, number] = [8000, 14000];
/** The name's font (see App.css) and how long the intro waits for it */
const PIXEL_FONT: string = '"press-start"';
const FONT_TIMEOUT_MS: number = 4000;

/** The intro plays once per visit, not every time you come back to the home page */
let introPlayed: boolean = false;

const prefersReducedMotion = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const randomBetween = (min: number, max: number): number => min + Math.random() * (max - min);

const translate = (x: number, y: number): string => `translate(${x}px, ${y}px)`;

interface Letter {
	/** Position in the whole name, counting across words */
	id: number,
	char: string
}

interface Word {
	id: number,
	letters: Letter[]
}

/** Words (kept whole when the name wraps) made of letters the UFO can pick up one at a time */
const splitName = (name: string): Word[] => {
	let next: number = 0;
	return name.trim().split(/\s+/).map((word: string, id: number) => ({
		id,
		letters: [...word].map((char: string) => ({ id: next++, char }))
	}));
};

/**
 * The name, with a UFO that flies in and beams it down letter by letter, then drops by
 * every so often to abduct a random letter (or the one you click) and put it back.
 */
const HeroNameBase: React.FC<Props> = ({ name, onReady }: Props): JSX.Element => {
	const classes: any = useStyles();
	const [animated] = useState<boolean>(() => !prefersReducedMotion());
	const [revealed, setRevealed] = useState<boolean>(() => !animated || introPlayed);

	useEffect(() => {
		if (revealed) {
			onReady?.();
		}
	}, [revealed, onReady]);

	const layerRef = useRef<HTMLDivElement>(null);
	const flyerRef = useRef<HTMLDivElement>(null);
	const tiltRef = useRef<HTMLDivElement>(null);
	const beamRef = useRef<HTMLSpanElement>(null);
	const lettersRef = useRef<HTMLSpanElement[]>([]);
	const abductRef = useRef<((index: number) => void) | null>(null);

	const words: Word[] = useMemo(() => splitName(name), [name]);

	useEffect(() => {
		const layer: HTMLDivElement | null = layerRef.current;
		const flyer: HTMLDivElement | null = flyerRef.current;
		const tilt: HTMLDivElement | null = tiltRef.current;
		const beam: HTMLSpanElement | null = beamRef.current;
		const letters: HTMLSpanElement[] = lettersRef.current;
		if (!animated || !layer || !flyer || !tilt || !beam || letters.length === 0) {
			return;
		}

		let stopped: boolean = false;
		let busy: boolean = false;
		let visitTimer: number = 0;
		let lastIndex: number = -1;

		/** Plays a Web Animation, then keeps its end state as inline style */
		const play = async (el: HTMLElement, keyframes: Keyframe[], options: KeyframeAnimationOptions): Promise<void> => {
			if (stopped) {
				throw new Error('stopped');
			}
			const animation: Animation = el.animate(keyframes, { fill: 'forwards', ...options });
			await animation.finished;
			animation.commitStyles();
			animation.cancel();
		};

		/** A pause timed on the animation clock, so leaving the page cancels it along with everything else */
		const wait = async (ms: number): Promise<void> => {
			if (stopped) {
				throw new Error('stopped');
			}
			await layer.animate([], { duration: ms }).finished;
		};

		const measure = (): Geometry => {
			const origin: DOMRect = layer.getBoundingClientRect();
			const ufoWidth: number = flyer.offsetWidth;
			const ufoHeight: number = ufoWidth * UFO_ASPECT;
			const boxes: Box[] = letters.map((letter: HTMLSpanElement) => {
				const rect: DOMRect = letter.getBoundingClientRect();
				return {
					left: rect.left - origin.left,
					top: rect.top - origin.top,
					bottom: rect.bottom - origin.top,
					width: rect.width,
					height: rect.height,
					centerX: rect.left - origin.left + rect.width / 2
				};
			});
			const nameTop: number = Math.min(...boxes.map((box: Box) => box.top));

			return {
				layerWidth: origin.width,
				ufoWidth,
				ufoHeight,
				laneY: nameTop - ufoHeight * 1.3,
				nameBottom: Math.max(...boxes.map((box: Box) => box.bottom)),
				letters: boxes
			};
		};

		/** Sizes the beam to reach down to `bottomY`, `width` wide where it lands */
		const aimBeam = (geo: Geometry, bottomY: number, width: number, pullingUp: boolean): void => {
			const top: number = geo.laneY + geo.ufoHeight * BEAM_TOP;
			const topWidth: number = geo.ufoWidth * 0.4;
			const inset: number = Math.max(0, (1 - topWidth / width) / 2) * 100;
			beam.style.width = `${width}px`;
			beam.style.height = `${Math.max(0, bottomY - top)}px`;
			beam.style.left = `${(geo.ufoWidth - width) / 2}px`;
			beam.style.clipPath = `polygon(${inset}% 0, ${100 - inset}% 0, 100% 100%, 0 100%)`;
			// The rings in the beam travel down when it drops something off and up when it pulls something in
			beam.style.animationDirection = pullingUp ? 'reverse' : 'normal';
		};

		const beamOn = (): Promise<void> => play(beam, [
			{ transform: 'scaleY(0)', opacity: 0 },
			{ transform: 'scaleY(1)', opacity: 1 }
		], { duration: 220, easing: 'ease-out' });

		const beamOff = (): Promise<void> => play(beam, [
			{ transform: 'scaleY(1)', opacity: 1 },
			{ transform: 'scaleY(0)', opacity: 0 }
		], { duration: 180, easing: 'ease-in' });

		/** A letter dropping out of the beam into place */
		const materialize = (letter: HTMLSpanElement): Promise<void> => play(letter, [
			{ opacity: 0, transform: 'translateY(-0.6em) scale(0.3)', filter: 'brightness(3)' },
			{ opacity: 1, transform: 'translateY(0.06em) scale(1.12, 0.88)', filter: 'brightness(1.8)', offset: 0.65 },
			{ opacity: 1, transform: 'none', filter: 'none' }
		], { duration: 420, easing: 'ease-out' });

		const markRevealed = (): void => {
			if (!stopped) {
				introPlayed = true;
				setRevealed(true);
			}
		};

		/** Flies across the whole screen, sweeping the beam over the name as each letter appears */
		const intro = async (): Promise<void> => {
			/*
			 * The letters have to be in the pixel font before they're measured: in the fallback font the name
			 * is narrower (it can even fit on one line on phones), so the beam would land in the wrong places.
			 * Give up waiting after a few seconds rather than never playing.
			 */
			await Promise.race([
				document.fonts.load(`1em ${PIXEL_FONT}`).catch(() => undefined),
				wait(FONT_TIMEOUT_MS)
			]);
			// Let the page's zoom-in (225ms) finish so the letters are where they'll stay
			await wait(280);
			const geo: Geometry = measure();
			const startX: number = -geo.ufoWidth - 24;
			const endX: number = geo.layerWidth + 24;
			const distance: number = endX - startX;
			const duration: number = Math.min(2600, Math.max(1600, distance / 0.7));
			/** When the saucer's center passes over x */
			const timeAt = (x: number): number => ((x - geo.ufoWidth / 2 - startX) / distance) * duration;

			const nameLeft: number = Math.min(...geo.letters.map((box: Box) => box.left));
			const nameRight: number = Math.max(...geo.letters.map((box: Box) => box.left + box.width));
			aimBeam(geo, geo.nameBottom, geo.letters[0].width * 1.4, false);

			// A gentle wave as it crosses
			const path: Keyframe[] = Array.from({ length: 13 }, (_: unknown, i: number) => {
				const t: number = i / 12;
				return { transform: translate(startX + distance * t, geo.laneY + Math.sin(t * Math.PI * 3) * geo.ufoHeight * 0.12) };
			});

			flyer.style.visibility = 'visible';
			tilt.style.transform = 'rotate(6deg)';
			await Promise.all([
				play(flyer, path, { duration, easing: 'linear' }),
				wait(Math.max(0, timeAt(nameLeft) - 140)).then(beamOn),
				wait(timeAt(nameRight) + 40).then(beamOff),
				// The rest of the page comes in as soon as the last letter lands, while the UFO is still flying off
				Promise.all(letters.map((letter: HTMLSpanElement, i: number) => wait(timeAt(geo.letters[i].centerX)).then(() => materialize(letter))))
					.then(markRevealed)
			]);
			flyer.style.visibility = 'hidden';
			tilt.style.transform = '';
		};

		/** Flies in, lifts a letter up into the saucer, drops it back and flies off */
		const abduct = async (index: number): Promise<void> => {
			const geo: Geometry = measure();
			const target: Box = geo.letters[index];
			const letter: HTMLSpanElement = letters[index];
			const fromLeft: boolean = Math.random() < 0.5;
			const dir: number = fromLeft ? 1 : -1;
			const offLeft: number = -geo.ufoWidth - 24;
			const offRight: number = geo.layerWidth + 24;
			const hoverX: number = target.centerX - geo.ufoWidth / 2;
			const hover: string = translate(hoverX, geo.laneY);
			// How far the letter rises to reach the saucer's belly
			const lift: number = geo.laneY + geo.ufoHeight * 0.55 - (target.top + target.height / 2);

			aimBeam(geo, target.bottom - target.height * 0.08, Math.max(target.width * 1.8, geo.ufoWidth * 0.9), true);
			flyer.style.visibility = 'visible';

			// Swoop in, tilted into the turn, with a little wobble as it brakes
			await Promise.all([
				play(flyer, [
					{ transform: translate(fromLeft ? offLeft : offRight, geo.laneY - geo.ufoHeight * 1.2) },
					{ transform: hover }
				], { duration: 1100, easing: 'cubic-bezier(0.22, 0.8, 0.3, 1)' }),
				play(tilt, [
					{ transform: `rotate(${dir * 14}deg)` },
					{ transform: `rotate(${dir * 10}deg)`, offset: 0.6 },
					{ transform: `rotate(${-dir * 5}deg)`, offset: 0.85 },
					{ transform: 'rotate(0deg)' }
				], { duration: 1100 })
			]);

			await beamOn();

			await play(letter, [
				{ transform: 'none', opacity: 1 },
				{ transform: `translateY(${lift * 0.15}px) rotate(-10deg)`, offset: 0.3 },
				{ transform: `translateY(${lift * 0.45}px) rotate(12deg) scale(0.85)`, offset: 0.6 },
				{ transform: `translateY(${lift * 0.8}px) rotate(-16deg) scale(0.55)`, opacity: 1, offset: 0.85 },
				{ transform: `translateY(${lift}px) rotate(0deg) scale(0.2)`, opacity: 0 }
			], { duration: 1100, easing: 'ease-in' });

			// Gulp
			await play(tilt, [
				{ transform: 'scale(1, 1)' },
				{ transform: 'scale(1.14, 0.86)', offset: 0.35 },
				{ transform: 'scale(0.94, 1.08)', offset: 0.7 },
				{ transform: 'scale(1, 1)' }
			], { duration: 320 });
			await wait(500);

			// Changed its mind: drop it back with a squash
			beam.style.animationDirection = 'normal';
			await play(letter, [
				{ transform: `translateY(${lift}px) scale(0.2)`, opacity: 0 },
				{ transform: `translateY(${lift * 0.85}px) scale(0.7)`, opacity: 1, offset: 0.15, easing: 'cubic-bezier(0.55, 0, 1, 0.45)' },
				{ transform: 'translateY(0) scale(1.18, 0.8)', offset: 0.7, easing: 'ease-out' },
				{ transform: 'translateY(-0.14em) scale(0.95, 1.06)', offset: 0.85, easing: 'ease-in' },
				{ transform: 'none', opacity: 1 }
			], { duration: 800 });

			await beamOff();

			// Zip off the other way, speeding up
			await Promise.all([
				play(flyer, [
					{ transform: hover },
					{ transform: translate(fromLeft ? offRight : offLeft, geo.laneY - geo.ufoHeight * 1.6) }
				], { duration: 750, easing: 'cubic-bezier(0.6, 0, 0.9, 0.5)' }),
				play(tilt, [
					{ transform: `rotate(${-dir * 6}deg)` },
					{ transform: `rotate(${dir * 14}deg)` }
				], { duration: 750 })
			]);
			flyer.style.visibility = 'hidden';
		};

		/** Runs one show at a time; a click mid-show is ignored */
		const perform = async (show: () => Promise<void>): Promise<void> => {
			if (busy || stopped) {
				return;
			}
			busy = true;
			try {
				await show();
			} catch {
				// Stopped (left the page) or interrupted: nothing to clean up
			} finally {
				busy = false;
			}
		};

		const abductLetter = (index: number): void => {
			lastIndex = index;
			void perform(() => abduct(index));
		};

		const scheduleVisit = (): void => {
			visitTimer = window.setTimeout(() => {
				if (!document.hidden && letters.length > 1) {
					let index: number = lastIndex;
					while (index === lastIndex) {
						index = Math.floor(Math.random() * letters.length);
					}
					abductLetter(index);
				}
				scheduleVisit();
			}, randomBetween(...VISIT_DELAY_MS));
		};

		const start = async (): Promise<void> => {
			if (!introPlayed) {
				await perform(intro);
				if (stopped) {
					return;
				}
				// In case the intro broke off partway: show the name anyway
				markRevealed();
			}
			abductRef.current = abductLetter;
			scheduleVisit();
		};

		// A tab opened in the background waits until it's looked at
		const onVisible = (): void => {
			if (!document.hidden) {
				document.removeEventListener('visibilitychange', onVisible);
				void start();
			}
		};
		if (document.hidden) {
			document.addEventListener('visibilitychange', onVisible);
		} else {
			void start();
		}

		return () => {
			stopped = true;
			abductRef.current = null;
			window.clearTimeout(visitTimer);
			document.removeEventListener('visibilitychange', onVisible);
			[layer, flyer, tilt, beam, ...letters].forEach((el: HTMLElement) => {
				el.getAnimations().forEach((animation: Animation) => animation.cancel());
			});
		};
	}, [animated, words]);

	const onLetterClick = (event: React.MouseEvent<HTMLSpanElement>): void => {
		const index: number = Number((event.target as HTMLElement).dataset.index);
		if (!Number.isNaN(index)) {
			abductRef.current?.(index);
		}
	};

	lettersRef.current = [];

	return (
		<div className={classes.heroName}>
			<div className={classes.flightLayer} ref={layerRef} aria-hidden='true'>
				<div className={classes.flyer} ref={flyerRef}>
					<span className={classes.tractorBeam} ref={beamRef} />
					<div ref={tiltRef}>
						<Ufo className={classes.flyerSaucer} />
					</div>
				</div>
			</div>
			<h1 className={`home-glitch ${revealed ? '' : classes.heroNamePending}`}>
				<span className='visually-hidden'>{name}</span>
				<span aria-hidden='true' onClick={onLetterClick}>
					{words.map((word: Word) => (
						<React.Fragment key={word.id}>
							{word.id > 0 && ' '}
							<span className={classes.heroWord}>
								{word.letters.map((letter: Letter) => (
									<span
										key={letter.id}
										className={classes.heroLetter}
										data-index={letter.id}
										ref={(el: HTMLSpanElement | null) => {
											if (el) {
												lettersRef.current[letter.id] = el;
											}
										}}
									>
										{letter.char}
									</span>
								))}
							</span>
						</React.Fragment>
					))}
				</span>
			</h1>
		</div>
	);
};

/** Memoized: the home page re-renders on every keystroke of its typewriter line */
export const HeroName: React.FC<Props> = React.memo(HeroNameBase);
