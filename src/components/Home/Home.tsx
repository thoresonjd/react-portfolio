import React, { useCallback, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Zoom } from '@mui/material';
import { ArrowForward as ArrowForwardIcon, ArrowOutward as ArrowOutwardIcon } from '@mui/icons-material';
import TabTitle from '../TabTitle';
import { HeroName } from './HeroName';
import { useDecode } from './useDecode';
import { useStyles } from '../../theme';
import about from '../../db/about.json';

const NAME: string = about.name;

interface TaglineChar {
	id: number,
	char: string
}

/** One span per character, so the pointer can tell which one it's over */
const TAGLINE_CHARS: TaglineChar[] = [...about.tagline].map((char: string, id: number) => ({ id, char }));

export const Home: React.FC = (): JSX.Element => {
	const classes: any = useStyles();
	// Everything around the name waits for the UFO to finish beaming it down
	const [ready, setReady] = useState<boolean>(false);
	const onNameReady = useCallback((): void => setReady(true), []);
	const { output, disturb } = useDecode(about.tagline, ready);
	const taglineChars: string[] = [...output];
	const lastDisturbedRef = useRef<number>(-1);

	const onTaglinePointer = (event: React.PointerEvent<HTMLSpanElement>): void => {
		const index: number = Number((event.target as HTMLElement).dataset.index);
		// Only when the pointer moves onto a new character
		if (!Number.isNaN(index) && index !== lastDisturbedRef.current) {
			lastDisturbedRef.current = index;
			disturb(index);
		}
	};

	return (
		<>
			<TabTitle title={NAME} />
			<div className={`${classes.page} ${classes.screenPage} ${classes.homeScreen}`}>
				<div className={classes.homeContainer}>
					<Zoom in={true}>
						<div className='home-glitch-hero' data-ready={ready}>
							<HeroName name={NAME} onReady={onNameReady} />
							<p className={`${classes.homeTagline} ${classes.homeReveal}`} style={{ transitionDelay: '0.1s' }}>
								<span className='visually-hidden'>{about.tagline}</span>
								{/* Pointing at it breaks the letters back up into static for a moment */}
								<span className={classes.homeTaglineText} aria-hidden='true' onPointerMove={onTaglinePointer}>
									{TAGLINE_CHARS.map((char: TaglineChar) => (
										<span key={char.id} data-index={char.id}>{taglineChars[char.id] ?? char.char}</span>
									))}
								</span>
							</p>
							<div className={`${classes.homeActions} ${classes.homeReveal}`} style={{ transitionDelay: '0.45s' }}>
								<Link className={classes.ctaPrimary} to='/services'>
									View services
									<ArrowForwardIcon className={classes.ctaArrow} />
								</Link>
								{about.booking ? (
									<a className={classes.ctaSecondary} href={about.booking} target='_blank' rel='noreferrer'>
										Book a call
										<ArrowOutwardIcon className={classes.ctaArrow} />
									</a>
								) : (
									<Link className={classes.ctaSecondary} to='/contact'>
										Get in touch
										<ArrowForwardIcon className={classes.ctaArrow} />
									</Link>
								)}
							</div>
						</div>
					</Zoom>
				</div>
				<div className={classes.homePlanet} aria-hidden='true' />
			</div>
		</>
	);
};
