import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Alien-looking script the text resolves out of. All Greek, Cyrillic and Latin-1 characters,
 * which JetBrains Mono ships, so each one is exactly as wide as a letter and the line never shifts.
 */
const NOISE: string = 'ΔΞΣΨΩΦΠλξψЖЮЯФБДЛЊЋ§¤';
/** Total time to resolve the whole line */
const DURATION_MS: number = 1100;
/** How often the unresolved characters flicker */
const FLICKER_MS: number = 55;
/** How many characters either side of the pointer break up */
const DISTURB_RADIUS: number = 2;
/** How long a disturbed character stays scrambled, picked at random in this range */
const DISTURB_MS: [number, number] = [180, 420];

const noiseChar = (): string => NOISE[Math.floor(Math.random() * NOISE.length)];

/** Characters for which `isNoise` is true replaced with noise; spaces stay, so the line wraps the same way */
const scramble = (chars: string[], isNoise: (index: number) => boolean): string => chars
	.map((char: string, i: number) => (char !== ' ' && isNoise(i) ? noiseChar() : char))
	.join('');

const prefersReducedMotion = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

interface Decode {
	/** The text as it should be shown right now */
	output: string,
	/** Scrambles the characters around `index` for a moment (e.g. under the pointer) */
	disturb: (index: number) => void
}

/**
 * Text that starts as static and decodes left to right once `active` turns true,
 * and breaks up again wherever it's disturbed. Use a monospace font so the noise
 * takes up the same room as the text.
 */
export const useDecode = (text: string, active: boolean): Decode => {
	const [reducedMotion] = useState<boolean>(prefersReducedMotion);
	const [output, setOutput] = useState<string>(() => (reducedMotion ? text : scramble([...text], () => true)));
	const decodedRef = useRef<boolean>(reducedMotion);
	/** Disturbed character → when it settles again */
	const disturbedRef = useRef<Map<number, number>>(new Map());
	const disturbFrameRef = useRef<number>(0);

	// The first decode, left to right
	useEffect(() => {
		if (!active || reducedMotion) {
			return;
		}

		const chars: string[] = [...text];
		const start: number = performance.now();
		let lastFlicker: number = 0;
		let frame: number = window.requestAnimationFrame(function tick(now: number): void {
			const settled: number = Math.floor(((now - start) / DURATION_MS) * chars.length);
			if (settled >= chars.length) {
				decodedRef.current = true;
				setOutput(text);
				return;
			}
			if (now - lastFlicker >= FLICKER_MS) {
				lastFlicker = now;
				setOutput(scramble(chars, (i: number) => i >= settled));
			}
			frame = window.requestAnimationFrame(tick);
		});

		return () => window.cancelAnimationFrame(frame);
	}, [text, active, reducedMotion]);

	useEffect(() => () => window.cancelAnimationFrame(disturbFrameRef.current), []);

	const disturb = useCallback((index: number): void => {
		// Leave the first decode alone, and skip it all for reduced motion
		if (!decodedRef.current || reducedMotion) {
			return;
		}

		const chars: string[] = [...text];
		const disturbed: Map<number, number> = disturbedRef.current;
		const now: number = performance.now();
		for (let i = Math.max(0, index - DISTURB_RADIUS); i <= Math.min(chars.length - 1, index + DISTURB_RADIUS); i++) {
			const settlesAt: number = now + DISTURB_MS[0] + Math.random() * (DISTURB_MS[1] - DISTURB_MS[0]);
			disturbed.set(i, Math.max(disturbed.get(i) ?? 0, settlesAt));
		}

		// One loop runs while anything is disturbed
		if (disturbFrameRef.current) {
			return;
		}
		let lastFlicker: number = 0;
		disturbFrameRef.current = window.requestAnimationFrame(function tick(time: number): void {
			disturbed.forEach((settlesAt: number, i: number) => {
				if (time >= settlesAt) {
					disturbed.delete(i);
				}
			});
			if (disturbed.size === 0) {
				disturbFrameRef.current = 0;
				setOutput(text);
				return;
			}
			if (time - lastFlicker >= FLICKER_MS) {
				lastFlicker = time;
				setOutput(scramble(chars, (i: number) => disturbed.has(i)));
			}
			disturbFrameRef.current = window.requestAnimationFrame(tick);
		});
	}, [text, reducedMotion]);

	return { output, disturb };
};
