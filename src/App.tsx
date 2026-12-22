import React from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { Router, Footer, Particles, ScrollBar } from './components';
import { PaletteProvider } from './theme';
// Bootstrap first so the site's own styles win
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

const App: React.FC = (): JSX.Element => {
	return (
		<HelmetProvider>
			<PaletteProvider>
				<Router />
				<Footer />
				<Particles />
				<ScrollBar />
			</PaletteProvider>
		</HelmetProvider>
	);
};

export default App;
