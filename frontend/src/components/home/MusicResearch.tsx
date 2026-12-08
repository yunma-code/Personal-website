import EntryRow from "./EntryRow";
import { researchExperience, researchProjects } from "../../data/content";

const MusicResearch: React.FC = () => {
	return (
		<section id="research" className="section section-research">
			<div className="section-heading">
				<span className="section-number">03</span>
				<h2>Music Technology Research</h2>
			</div>

			<h3 className="group-label">Research Experience</h3>
			<div className="entry-list">
				{researchExperience.map((entry) => (
					<EntryRow key={entry.title} entry={entry} />
				))}
			</div>

			<h3 className="group-label">Research Projects</h3>
			<div className="entry-list">
				{researchProjects.map((entry) => (
					<EntryRow key={entry.title} entry={entry} />
				))}
			</div>
		</section>
	);
};

export default MusicResearch;
