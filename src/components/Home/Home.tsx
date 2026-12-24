import React from 'react';
import { Zoom } from '@mui/material';
import TabTitle from '../TabTitle';
import { HeroName } from './HeroName';
import { useStyles } from '../../theme';
import about from '../../db/about.json';

const NAME: string = about.name;

export const Home: React.FC = (): JSX.Element => {
	const classes: any = useStyles();

	return (
		<>
			<TabTitle title={NAME} />
			<div className={`${classes.page} ${classes.screenPage} ${classes.homeScreen}`}>
				<div className={classes.homeContainer}>
					<Zoom in={true}>
						<div className='home-glitch-hero'>
							<HeroName name={NAME} />
						</div>
					</Zoom>
				</div>
				<div className={classes.homePlanet} aria-hidden='true' />
			</div>
		</>
	);
};
