import EntryRow from "./EntryRow";
import { internships, courseProjects, coursework, skillGroups } from "../../data/content";

const ComputerScience: React.FC = () => {
	return (
		<section id="work" className="section section-cs">
			<div className="section-heading">
				<span className="section-number">02</span>
				<h2>Computer Science</h2>
			</div>

			<h3 className="group-label">Internships</h3>
			<div className="entry-list">
				{internships.map((entry) => (
					<EntryRow key={entry.title} entry={entry} />
				))}
			</div>

			<h3 className="group-label">Projects</h3>
			<div className="entry-list">
				{courseProjects.map((entry) => (
					<EntryRow key={entry.title} entry={entry} />
				))}
			</div>

			<h3 className="group-label">Coursework & Skills</h3>
			<div className="entry-row">
				<div className="entry-date">Coursework</div>
				<div className="entry-body">
					<p className="tag-line">{coursework.join(" · ")}</p>
				</div>
			</div>
			{skillGroups.map((group) => (
				<div className="entry-row" key={group.label}>
					<div className="entry-date">{group.label}</div>
					<div className="entry-body">
						<div className="entry-meta">
							{group.items.map((item) => (
								<span key={item} className="entry-tag">
									{item}
								</span>
							))}
						</div>
					</div>
				</div>
			))}
		</section>
	);
};

export default ComputerScience;
