import { useEffect, useState } from 'react';

const TYPE_MS: number = 70;
const DELETE_MS: number = 35;
const HOLD_MS: number = 1600;
const GAP_MS: number = 350;

const prefersReducedMotion = (): boolean =>
	typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Types each phrase out, holds it, deletes it, then moves to the next.
 * Returns null when the visitor prefers reduced motion, so the caller can show static text.
 * Pass a stable array (e.g. defined outside the component).
 */
export const useTypewriter = (phrases: string[]): string | null => {
	const [reduceMotion] = useState<boolean>(prefersReducedMotion);
	const [text, setText] = useState<string>('');

	useEffect(() => {
		if (reduceMotion || phrases.length === 0) {
			return;
		}

		let phraseIndex: number = 0;
		let length: number = 0;
		let deleting: boolean = false;
		let timer: number = 0;

		const tick = (): void => {
			const phrase: string = phrases[phraseIndex];
			length += deleting ? -1 : 1;
			setText(phrase.slice(0, length));

			let delay: number = deleting ? DELETE_MS : TYPE_MS;
			if (!deleting && length >= phrase.length) {
				deleting = true;
				delay = HOLD_MS;
			} else if (deleting && length <= 0) {
				deleting = false;
				phraseIndex = (phraseIndex + 1) % phrases.length;
				delay = GAP_MS;
			}
			timer = window.setTimeout(tick, delay);
		};

		timer = window.setTimeout(tick, GAP_MS * 2);
		return () => window.clearTimeout(timer);
	}, [phrases, reduceMotion]);

	return reduceMotion ? null : text;
};
