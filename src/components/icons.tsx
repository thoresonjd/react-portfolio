import React from 'react';
import {
	SvgIconComponent,
	Language,
	SupportAgent,
	Router,
	Cloud,
	Security,
	Code,
	Devices,
	Storage,
	Brush,
	Build,
	Settings
} from '@mui/icons-material';

/** Names you can use for "icon" in services.json and projects.json */
export const ICONS: Record<string, SvgIconComponent> = {
	web: Language,
	support: SupportAgent,
	network: Router,
	cloud: Cloud,
	security: Security,
	code: Code,
	devices: Devices,
	data: Storage,
	design: Brush,
	repair: Build,
	settings: Settings
};

const getIcon = (name?: string): SvgIconComponent => (name && ICONS[name]) || Settings;

interface NamedIconProps {
	/** A key of ICONS; unknown names fall back to a gear */
	name?: string,
	className?: string
}

export const NamedIcon: React.FC<NamedIconProps> = ({ name, className }: NamedIconProps): JSX.Element =>
	React.createElement(getIcon(name), { className });

const linkIcons: Record<string, string> = import.meta.glob<string>('../assets/icons/*.svg', {
	eager: true,
	import: 'default'
});

/** Looks up an "icon-path" from about.json, e.g. "assets/icons/github.svg" */
export const getLinkIcon = (iconPath: string): string | undefined => linkIcons[`../${iconPath}`];

const projectImages: Record<string, string> = import.meta.glob<string>('../assets/images/projects/*.{png,jpg,jpeg,webp,avif,gif,svg}', {
	eager: true,
	import: 'default'
});

/** Looks up an "image" from projects.json, a file name inside src/assets/images/projects/ */
export const getProjectImage = (fileName?: string): string | undefined =>
	fileName ? projectImages[`../assets/images/projects/${fileName}`] : undefined;
