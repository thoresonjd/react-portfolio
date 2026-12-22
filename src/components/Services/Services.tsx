import React from 'react';
import { Link } from 'react-router-dom';
import { Typography, Zoom } from '@mui/material';
import { ArrowForward as ArrowForwardIcon } from '@mui/icons-material';
import TabTitle from '../TabTitle';
import PageHeader from '../PageHeader';
import { NamedIcon } from '../icons';
import { useStyles } from '../../theme';
import services from '../../db/services.json';
import process from '../../db/process.json';

interface Service {
	title: string,
	icon: string,
	description: string,
	features: string[],
	price?: string
}

interface Step {
	title: string,
	description: string
}

const pad = (value: number): string => String(value).padStart(2, '0');

export const Services: React.FC = (): JSX.Element => {
	const classes: any = useStyles();
	const transitionDelay: number = 50;

	return (
		<>
			<TabTitle title='Services' />
			<div className={classes.page}>
				<PageHeader
					title='Services'
					intro='Practical tech help for small businesses and busy households. Clear prices, no jargon.'
				/>

				<div className={classes.cardGrid}>
					{services.map((service: Service, index: number) => (
						<Zoom key={service.title} in={true} style={{ transitionDelay: `${transitionDelay * index}ms` }}>
							<article className={classes.card}>
								<div className={classes.cardTop}>
									<span className={classes.cardIconBox}><NamedIcon name={service.icon} /></span>
									<span className={classes.muted}>{pad(index + 1)}</span>
								</div>
								<Typography className={classes.itemHeader} component='h2'>{service.title}</Typography>
								<Typography className={classes.bodyText}>{service.description}</Typography>
								{service.features.length > 0 && (
									<ul className={classes.featureList}>
										{service.features.map((feature: string) => <li key={feature}>{feature}</li>)}
									</ul>
								)}
								<div className={classes.cardFooter}>
									{service.price && <span className={classes.price}>{service.price}</span>}
									<Link className={classes.arrowLink} to='/contact' state={{ topic: service.title }}>
										Ask about this
										<ArrowForwardIcon className={classes.ctaArrow} />
									</Link>
								</div>
							</article>
						</Zoom>
					))}
				</div>

				{process.length > 0 && (
					<section className={classes.section}>
						<div className={classes.sectionHeader}>
							<Typography className={classes.sectionTitle} component='h2'>How it works</Typography>
							<span className={classes.muted}>{process.length} steps, no surprises</span>
						</div>
						<ol className={classes.processGrid}>
							{process.map((step: Step, index: number) => (
								<li key={step.title} className={classes.processStep}>
									<span className={classes.stepNumber}>{pad(index + 1)}</span>
									<Typography className={classes.itemHeader} component='h3'>{step.title}</Typography>
									<Typography className={classes.bodyText}>{step.description}</Typography>
								</li>
							))}
						</ol>
					</section>
				)}

				<section className={`${classes.section} ${classes.ctaBand}`}>
					<div className={classes.ctaBandText}>
						<Typography className={classes.sectionTitle} component='h2'>Not sure what you need?</Typography>
						<Typography className={classes.bodyText}>
							Tell me what&apos;s going on and I&apos;ll point you in the right direction. No obligation.
						</Typography>
					</div>
					<Link className={classes.ctaPrimary} to='/contact'>
						get in touch
						<ArrowForwardIcon className={classes.ctaArrow} />
					</Link>
				</section>
			</div>
		</>
	);
};
