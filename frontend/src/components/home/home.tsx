import "./home.css";
import TopNav from "../navbar/navbar";
import ComputerScience from "./ComputerScience";
import MusicResearch from "./MusicResearch";
import Composition from "./Composition";
import About from "./About";
import Contact from "./Contact";
import Hobbies from "./Hobbies";
import { hero } from "../../data/content";

const Home: React.FC = () => {
	return (
		<div className="page">
			<TopNav />

			<main id="top">
				<section className="hero">
					<h1 className="hero-name">{hero.name}</h1>
					<p className="hero-roles">{hero.roles}</p>
					<p className="hero-intro">{hero.intro}</p>
					<div className="hero-links">
						{hero.links.map((link) => (
							<a key={link.label} href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
								{link.label}
							</a>
						))}
					</div>
				</section>

				<div className="staff-rule" aria-hidden="true" />

				<About />
				<ComputerScience />
				<MusicResearch />
				<Composition />
				<Hobbies />
				<Contact />

				<footer className="site-footer">© 2026 Yun Ma.</footer>
			</main>
		</div>
	);
};

export default Home;
