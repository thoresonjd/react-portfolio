import React from 'react';
import { UFO_CSS_COLORS, UFO_RECTS, UfoRect } from './pixels';

interface Props {
	className?: string
}

/** Pixel-art saucer in the active palette's colors, with blinking lights (decorative) */
export const Ufo: React.FC<Props> = ({ className }: Props): JSX.Element => (
	<svg
		className={className}
		viewBox='0 3 16 10'
		shapeRendering='crispEdges'
		aria-hidden='true'
		focusable='false'
	>
		{UFO_RECTS.map((rect: UfoRect) => (
			<rect
				key={`${rect.x}-${rect.y}`}
				x={rect.x}
				y={rect.y}
				width={rect.width}
				height={1}
				fill={UFO_CSS_COLORS[rect.part]}
				className={rect.part === 'L' ? 'ufo-light' : undefined}
				style={rect.part === 'L' ? { animationDelay: `${rect.x * 0.12}s` } : undefined}
			/>
		))}
	</svg>
);
