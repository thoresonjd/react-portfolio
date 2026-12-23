import Router from './Router';
import Navbar from './Navbar';
import Home from './Home';
import Services from './Services';
import Projects from './Projects';
import Contact from './Contact';
import NotFound from './404';
import Footer from './Footer';
import ScrollBar from './ScrollBar';
// Particles is left out on purpose: App.tsx loads it lazily, and exporting it here would bundle it up front

export {
	Router,
	Navbar,
	Home,
	Services,
	Projects,
	Contact,
	NotFound,
	Footer,
	ScrollBar
};
