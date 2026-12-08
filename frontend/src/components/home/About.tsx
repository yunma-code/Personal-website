import { aboutBio, education } from "../../data/content";

const About: React.FC = () => {
	return (
		<section id="about" className="section section-about">
			<div className="section-heading">
				<span className="section-number">01</span>
				<h2>About</h2>
			</div>

			<p className="about-bio">{aboutBio}</p>

			<div className="entry-list">
				{education.map((entry) => (
					<div className="entry-row" key={entry.title}>
						<div className="entry-date">{entry.date}</div>
						<div className="entry-body">
							<h3 className="entry-title">{entry.title}</h3>
							<p className="entry-org">{entry.org}</p>
						</div>
					</div>
				))}
			</div>
		</section>
	);
};

export default About;
