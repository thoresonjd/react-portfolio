import React, { Suspense, lazy } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { Router, Footer, ScrollBar } from './components';
import { PaletteProvider } from './theme';
// Bootstrap first so the site's own styles win
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// The particle library is big, so the page renders first and the stars fade in once it arrives
const Particles = lazy(() => import('./components/Particles'));

const App: React.FC = (): JSX.Element => {
	return (
		<HelmetProvider>
			<PaletteProvider>
				<Router />
				<Footer />
				<Suspense fallback={null}>
					<Particles />
				</Suspense>
				<ScrollBar />
			</PaletteProvider>
		</HelmetProvider>
	);
};

export default App;
