import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Navbar as NavigationBar, Nav, Container } from 'react-bootstrap';
import { useStyles } from '../../theme';
import { PaletteSwitcher } from './PaletteSwitcher';
import routes from './routes.json';
import brand from '../../assets/images/logo.png';
import about from '../../db/about.json';

export const Navbar: React.FC = (): JSX.Element => {
	const classes: any = useStyles();

	return (
		<NavigationBar className={classes.navbar} expand='lg' collapseOnSelect>
			<Container>
				<NavigationBar.Brand className={classes.brandLink} as={Link} to='/'>
					<img className={`${classes.brand} palette-image`} src={brand} alt={about.name} />
				</NavigationBar.Brand>
				<PaletteSwitcher />
				<NavigationBar.Toggle className={classes.navbarToggler} aria-controls='basic-navbar-nav'>
					<span></span>
					<span></span>
				</NavigationBar.Toggle>
				<NavigationBar.Collapse id='basic-navbar-nav'>
					<Nav style={{ margin: 'auto' }}>
						{routes.map((route: any) => (
							<Nav.Item style={{ margin: 'auto' }} key={route.to}>
								<Nav.Link as={NavLink} to={route.to} eventKey={route.to} end>
									<span className={classes.button}>{route.name}</span>
								</Nav.Link>
							</Nav.Item>
						))}
					</Nav>
				</NavigationBar.Collapse>
			</Container>
		</NavigationBar>
	);
};
