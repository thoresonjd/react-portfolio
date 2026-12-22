import React from 'react';
import { Zoom } from '@mui/material';
import TabTitle from '../TabTitle';
import PageHeader from '../PageHeader';
import { ProjectItem, Project } from './ProjectItem';
import { useStyles } from '../../theme';
import projects from '../../db/projects.json';

export const Projects: React.FC = (): JSX.Element => {
	const classes: any = useStyles();
	const transitionDelay: number = 60;

	return (
		<>
			<TabTitle title='Projects' />
			<div className={classes.page}>
				<PageHeader
					title='Projects'
					intro='Recent work for local businesses, plus a few tools of my own.'
				/>
				<div className={classes.projectGrid}>
					{projects.map((project: Project, index: number) => (
						<Zoom key={project.title} in={true} style={{ transitionDelay: `${transitionDelay * index}ms` }}>
							<article
								className={`${classes.card} ${classes.projectCard} ${index === 0 ? classes.projectFeatured : ''}`}
							>
								<ProjectItem project={project} />
							</article>
						</Zoom>
					))}
				</div>
			</div>
		</>
	);
};
