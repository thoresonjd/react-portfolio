import React from 'react';
import { Typography } from '@mui/material';
import { ArrowOutward as ArrowOutwardIcon } from '@mui/icons-material';
import { ProjectTag } from './ProjectTag';
import { NamedIcon, getProjectImage } from '../icons';
import { useStyles } from '../../theme';

export interface Project {
	title: string,
	category?: string,
	icon?: string,
	year?: string,
	description: string,
	result?: string,
	tags?: string[],
	/** A file name inside src/assets/images/projects/; without one, the card shows the icon */
	image?: string,
	ref?: string,
	'ref-label'?: string,
	github?: string
}

interface Props {
	project: Project
}

export const ProjectItem: React.FC<Props> = ({ project }: Props): JSX.Element => {
	const classes: any = useStyles();
	const image: string | undefined = getProjectImage(project.image);
	const tags: string[] = project.tags || [];

	return (
		<>
			<div className={classes.projectCover}>
				{image ? <img className={classes.projectImage} src={image} alt='' /> : <NamedIcon name={project.icon} />}
				{project.category && <span className={classes.coverLabel}>{project.category}</span>}
			</div>
			<div className={classes.projectBody}>
				{project.year && <span className={classes.muted}>{project.year}</span>}
				<Typography className={classes.itemHeader} component='h2'>{project.title}</Typography>
				<Typography className={classes.bodyText}>{project.description}</Typography>
				{project.result && (
					<Typography className={classes.projectResult} component='p'>{project.result}</Typography>
				)}
				{tags.length > 0 && (
					<div className={classes.projectTags}>
						{tags.map((tag: string) => <ProjectTag key={tag} label={tag} />)}
					</div>
				)}
				{(project.ref || project.github) && (
					<div className={classes.projectLinks}>
						{project.ref && (
							<a className={classes.arrowLink} href={project.ref} target='_blank' rel='noreferrer'>
								{project['ref-label'] || 'View project'}
								<ArrowOutwardIcon className={classes.ctaArrow} />
							</a>
						)}
						{project.github && (
							<a className={classes.arrowLink} href={project.github} target='_blank' rel='noreferrer'>
								Source code
								<ArrowOutwardIcon className={classes.ctaArrow} />
							</a>
						)}
					</div>
				)}
			</div>
		</>
	);
};
