import React, { useEffect, useRef } from 'react';
import { useStyles } from '../../theme';

/** How long the thumb stays fully visible after the page stops scrolling */
const IDLE_DELAY_MS: number = 900;
const MIN_THUMB_PX: number = 32;

/*
 * Bootstrap turns on `scroll-behavior: smooth`, which would make dragging lag behind the pointer.
 * 'instant' overrides it (cast because this TypeScript version's DOM types predate the value).
 */
const INSTANT: ScrollBehavior = 'instant' as ScrollBehavior;

interface Metrics {
	trackHeight: number,
	thumbHeight: number,
	maxScroll: number
}

const getMetrics = (track: HTMLElement): Metrics => {
	const viewport: number = window.innerHeight;
	const total: number = document.documentElement.scrollHeight;
	const trackHeight: number = track.clientHeight;

	return {
		trackHeight,
		thumbHeight: Math.max(MIN_THUMB_PX, trackHeight * (viewport / total)),
		maxScroll: Math.max(0, total - viewport)
	};
};

/**
 * Page scrollbar drawn on top of the content. The native one is hidden in App.css,
 * so the page keeps its full width whether or not it scrolls.
 */
export const ScrollBar: React.FC = (): JSX.Element => {
	const classes: any = useStyles();
	const trackRef = useRef<HTMLDivElement>(null);
	const thumbRef = useRef<HTMLDivElement>(null);
	const dragRef = useRef<{ startY: number, startScroll: number } | null>(null);

	useEffect(() => {
		const track: HTMLDivElement | null = trackRef.current;
		const thumb: HTMLDivElement | null = thumbRef.current;
		if (!track || !thumb) {
			return;
		}

		let frame: number = 0;
		let idleTimer: number = 0;

		const render = (): void => {
			frame = 0;
			const hasOverflow: boolean = document.documentElement.scrollHeight - window.innerHeight > 1;
			track.style.display = hasOverflow ? '' : 'none';
			if (!hasOverflow) {
				return;
			}

			const { trackHeight, thumbHeight, maxScroll } = getMetrics(track);
			const progress: number = Math.min(1, Math.max(0, window.scrollY / maxScroll));
			thumb.style.height = `${thumbHeight}px`;
			thumb.style.transform = `translateY(${(trackHeight - thumbHeight) * progress}px)`;
		};

		const scheduleRender = (): void => {
			if (!frame) {
				frame = window.requestAnimationFrame(render);
			}
		};

		const onScroll = (): void => {
			scheduleRender();
			track.dataset.active = 'true';
			window.clearTimeout(idleTimer);
			idleTimer = window.setTimeout(() => {
				delete track.dataset.active;
			}, IDLE_DELAY_MS);
		};

		// Content height changes (route changes, images loading) don't fire scroll or resize events
		const resizeObserver: ResizeObserver = new ResizeObserver(scheduleRender);
		const root: HTMLElement | null = document.getElementById('root');
		resizeObserver.observe(document.documentElement);
		if (root) {
			resizeObserver.observe(root);
		}

		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', scheduleRender);
		render();

		return () => {
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', scheduleRender);
			resizeObserver.disconnect();
			window.cancelAnimationFrame(frame);
			window.clearTimeout(idleTimer);
		};
	}, []);

	const onThumbPointerDown = (event: React.PointerEvent<HTMLDivElement>): void => {
		event.preventDefault();
		event.stopPropagation();
		event.currentTarget.setPointerCapture(event.pointerId);
		dragRef.current = { startY: event.clientY, startScroll: window.scrollY };
		if (trackRef.current) {
			trackRef.current.dataset.dragging = 'true';
		}
	};

	const onThumbPointerMove = (event: React.PointerEvent<HTMLDivElement>): void => {
		const drag = dragRef.current;
		const track: HTMLDivElement | null = trackRef.current;
		if (!drag || !track) {
			return;
		}

		const { trackHeight, thumbHeight, maxScroll } = getMetrics(track);
		const travel: number = trackHeight - thumbHeight;
		if (travel <= 0) {
			return;
		}

		const delta: number = (event.clientY - drag.startY) * (maxScroll / travel);
		window.scrollTo({ top: drag.startScroll + delta, behavior: INSTANT });
	};

	const endDrag = (event: React.PointerEvent<HTMLDivElement>): void => {
		dragRef.current = null;
		if (event.currentTarget.hasPointerCapture(event.pointerId)) {
			event.currentTarget.releasePointerCapture(event.pointerId);
		}
		if (trackRef.current) {
			delete trackRef.current.dataset.dragging;
		}
	};

	// Clicking the empty track jumps so the thumb centers on the click
	const onTrackPointerDown = (event: React.PointerEvent<HTMLDivElement>): void => {
		const track: HTMLDivElement | null = trackRef.current;
		if (!track || event.target !== track) {
			return;
		}

		const { trackHeight, thumbHeight, maxScroll } = getMetrics(track);
		const travel: number = trackHeight - thumbHeight;
		if (travel <= 0) {
			return;
		}

		const clickY: number = event.clientY - track.getBoundingClientRect().top - thumbHeight / 2;
		const reduceMotion: boolean = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		window.scrollTo({
			top: (clickY / travel) * maxScroll,
			behavior: reduceMotion ? INSTANT : 'smooth'
		});
	};

	return (
		<div
			ref={trackRef}
			className={classes.scrollTrack}
			onPointerDown={onTrackPointerDown}
			aria-hidden='true'
		>
			<div
				ref={thumbRef}
				className={classes.scrollThumb}
				onPointerDown={onThumbPointerDown}
				onPointerMove={onThumbPointerMove}
				onPointerUp={endDrag}
				onPointerCancel={endDrag}
			/>
		</div>
	);
};
