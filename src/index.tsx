import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/700.css';
import './index.css';
import App from './App';

/*
 * iPhone and iPad Safari don't draw fixed layers under their status bar and toolbar, so there the
 * background effects scroll with the page instead (see .ios in App.css and Particles.tsx)
 */
if (CSS.supports('-webkit-touch-callout', 'none')) {
	document.documentElement.classList.add('ios');
}

// Links shared before the switch to plain URLs look like /#/services; send them to /services
if (window.location.hash.startsWith('#/')) {
	window.history.replaceState(null, '', import.meta.env.BASE_URL.replace(/\/$/, '') + window.location.hash.slice(1));
}

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
	<React.StrictMode>
		<App />
	</React.StrictMode>
);
