import React from 'react';
import { useLocation } from 'react-router-dom';
import { Avatar, Typography } from '@mui/material';
import TabTitle from '../TabTitle';
import { ContactForm } from './ContactForm';
import { useStyles } from '../../theme';
import avatar from '../../assets/images/alien.png';
import about from '../../db/about.json';

interface AboutLink {
	title: string,
	value: string,
	ref: string,
	'icon-path': string
}

/** The alien over the message form; the form is the page. Links live in the footer. */
export const Contact: React.FC = (): JSX.Element => {
	const classes: any = useStyles();
	const location = useLocation();
	const links: AboutLink[] = about.links;
	const email: AboutLink | undefined = links.find((link: AboutLink) => link.ref.startsWith('mailto:'));
	// Set by a service card's "Ask about this" link
	const topic: string | undefined = (location.state as { topic?: string } | null)?.topic;

	return (
		<>
			<TabTitle title='Contact' />
			<div className={`${classes.page} ${classes.contactPage}`}>
				{/* The page's heading for screen readers; visually, the alien and the form say it */}
				<h1 className={classes.srOnly}>Get in touch</h1>
				<Avatar
					className={classes.contactAvatar}
					src={avatar}
					alt=''
					// Only the artwork is hue-shifted; the ring is already in the palette's colors
					imgProps={{ className: 'palette-image' }}
				/>
				<div className={classes.contactMain}>
					{email && <ContactForm email={email.ref} initialTopic={topic} />}
					{about.booking && (
						<Typography className={classes.contactAside} component='p'>
							Rather talk? <a href={about.booking} target='_blank' rel='noreferrer'>Book a call &#8599;</a>
						</Typography>
					)}
				</div>
			</div>
		</>
	);
};
