import { Link } from "react-router-dom";

const NotFound: React.FC = () => {
	return (
		<section>
			<h1>404</h1>
			<p>Page not found</p>
			<Link to="/">Back to home</Link>
		</section>
	);
};

export default NotFound;
