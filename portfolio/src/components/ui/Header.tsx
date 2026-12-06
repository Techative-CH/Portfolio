import { NavLink } from "react-router-dom";

const Header: React.FC = () => {
	const links = [{ name: "Home", path: "/" }];

	return (
		<header>
			<nav>
				<NavLink to="/">Samuel Banfi</NavLink>
				{links.map((link) => (
					<NavLink key={link.path} to={link.path}>
						{link.name}
					</NavLink>
				))}
			</nav>
		</header>
	);
};

export default Header;
