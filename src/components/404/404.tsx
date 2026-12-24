import React from 'react';
import { Link } from 'react-router-dom';
import { Typography } from '@mui/material';
import { ArrowForward as ArrowForwardIcon } from '@mui/icons-material';
import TabTitle from '../TabTitle';
import Ufo from '../Ufo';
import { useStyles } from '../../theme';

export const NotFound: React.FC = (): JSX.Element => {
	const classes: any = useStyles();

	return (
		<>
			<TabTitle title='Page not found' />
			<div className={`${classes.page} ${classes.screenPage}`}>
				<div className={classes.notFound}>
					<div className={classes.notFoundUfo} aria-hidden='true'>
						<Ufo />
						<span className={classes.notFoundBeam} />
					</div>
					<h1 className={classes.notFoundCode}>404</h1>
					<Typography className={classes.sectionTitle} component='p'>Lost in space</Typography>
					<Typography className={`${classes.bodyText} ${classes.notFoundText}`}>
						This page drifted out of orbit. Let&apos;s get you back somewhere familiar.
					</Typography>
					<Link className={classes.ctaPrimary} to='/'>
						back to base
						<ArrowForwardIcon className={classes.ctaArrow} />
					</Link>
				</div>
			</div>
		</>
	);
};
