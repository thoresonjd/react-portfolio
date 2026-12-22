import React from 'react';
import { Helmet } from 'react-helmet-async';
import about from '../../db/about.json';

interface Props {
	title: string
}

/** Sets the browser tab title, e.g. "Services · Your Name" */
export const TabTitle: React.FC<Props> = ({ title }: Props): JSX.Element => {
	return (
		<Helmet>
			<title>{title === about.name ? title : `${title} · ${about.name}`}</title>
		</Helmet>
	);
};
