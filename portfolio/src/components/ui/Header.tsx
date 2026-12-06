import { NavLink } from "react-router-dom";

const Header: React.FC = () => {
	const links = [
		{ name: "Home", path: "/" },
		{ name: "About", path: "/about" },
		{ name: "Projects", path: "/projects" },
		{ name: "Contact", path: "/contact" },
	];

	return (
		<header className="border p-3 rounded">
			<nav className="flex justify-between">
				<NavLink to="/">Samuel Banfi</NavLink>
				<div className="flex gap-3">
					{links.map((link) => (
						<NavLink
							key={link.path}
							to={link.path}
							className={({ isActive }) =>
								`transition-colors ${
									isActive
										? "text-violet-500 font-bold"
										: "text-zinc-400 hover:text-white"
								}`
							}>
							{link.name}
						</NavLink>
					))}
				</div>
				<div />
			</nav>
		</header>
	);
};

export default Header;
