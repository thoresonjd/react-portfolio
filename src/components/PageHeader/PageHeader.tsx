import React from 'react';
import { Typography } from '@mui/material';
import { useStyles } from '../../theme';

interface Props {
	title: string,
	intro?: string
}

/** Page heading: the pixel title and an optional short intro under it */
export const PageHeader: React.FC<Props> = ({ title, intro }: Props): JSX.Element => {
	const classes: any = useStyles();

	return (
		<header className={classes.pageHeader}>
			<Typography className={classes.pageTitle} variant='h4' component='h1'>
				{title}
			</Typography>
			{intro && (
				<Typography className={`${classes.bodyText} ${classes.pageIntro}`}>
					{intro}
				</Typography>
			)}
		</header>
	);
};
