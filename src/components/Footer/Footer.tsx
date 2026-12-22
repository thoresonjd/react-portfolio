import React from 'react';
import { Tooltip } from '@mui/material';
import { getLinkIcon } from '../icons';
import { useStyles } from '../../theme';
import about from '../../db/about.json';

const YEAR: number = new Date().getFullYear();

interface AboutLink {
	title: string,
	value: string,
	ref: string,
	'icon-path': string
}

/** Copyright on the left, and every link in about.json as an icon button on the right */
export const Footer: React.FC = (): JSX.Element => {
	const classes: any = useStyles();

	return (
		<footer className={classes.footer}>
			<div className={classes.footerInner}>
				<span className={classes.muted}>&copy; {YEAR} {about.name}</span>
				<nav className={classes.footerLinks} aria-label='Elsewhere'>
					{about.links.map((link: AboutLink) => (
						<Tooltip key={link.title} title={link.title} arrow>
							<a
								className={`${classes.iconButton} ${classes.footerIcon}`}
								href={link.ref}
								target={link.ref.startsWith('mailto:') ? undefined : '_blank'}
								rel='noreferrer'
								aria-label={`${link.title}: ${link.value}`}
							>
								<img className={classes.iconButtonImage} src={getLinkIcon(link['icon-path'])} alt='' />
							</a>
						</Tooltip>
					))}
				</nav>
			</div>
		</footer>
	);
};
