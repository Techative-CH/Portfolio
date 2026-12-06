import { FaLocationDot, FaGithub, FaLinkedin } from "react-icons/fa6";

const Home: React.FC = () => {
	return (
		<main className="max-w-3xl mx-auto px-6 py-24">
			<h1 className="text-4xl font-bold tracking-tight">Hi, I'm Samuel 👋</h1>
			<h2 className="text-2xl text-violet-500 my-4">
				Software Devloper & Cybersecurity Enthusiast
			</h2>
			<p className="text-zinc-400 leading-relaxed my-4">
				I'm passionate about building software, exploring new technologies and solving
				complex problems. My interests span software engineering, web development,
				cybersecurity (<span className="text-red-500">red team</span>) and photography.
			</p>
			<div className="flex gap-2 items-center text-zinc-400 my-4">
				<FaLocationDot className="text-violet-500" size={16} />
				<p>Lugano, Switzerland</p>
			</div>
			<div className="flex gap-3">
				<a href="https://github.com/Techative-CH" target="_blank" rel="noopener noreferrer">
					<FaGithub size={20} />
				</a>
				<a
					href="https://www.linkedin.com/in/samuel-banfi/"
					target="_blank"
					rel="noopener noreferrer">
					<FaLinkedin size={20} />
				</a>
			</div>
		</main>
	);
};

export default Home;
