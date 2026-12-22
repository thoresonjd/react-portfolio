import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import {
	Navbar,
	Home,
	Services,
	Projects,
	Contact,
	NotFound
} from '../';

/** Start each page at the top instead of keeping the previous page's scroll position */
const ScrollToTop: React.FC = (): null => {
	const { pathname } = useLocation();

	useEffect(() => {
		window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
	}, [pathname]);

	return null;
};

export const Router: React.FC = (): JSX.Element => {
	return (
		<HashRouter>
			<ScrollToTop />
			<Navbar />
			<main className='page-main'>
				<Routes>
					<Route path='/' element={<Home />} />
					<Route path='/services' element={<Services />} />
					<Route path='/projects' element={<Projects />} />
					<Route path='/contact' element={<Contact />} />
					<Route path='*' element={<NotFound />} />
				</Routes>
			</main>
		</HashRouter>
	);
};
