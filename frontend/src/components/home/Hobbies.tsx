import { hobbies } from "../../data/content";

const Hobbies: React.FC = () => {
	if (hobbies.length === 0) return null;

	return (
		<section id="hobbies" className="section section-hobbies">
			<div className="section-heading">
				<span className="section-number">05</span>
				<h2>Hobbies</h2>
			</div>

			<ul className="hobby-list">
				{hobbies.map((hobby) => (
					<li key={hobby.label}>
						<span className="hobby-label">{hobby.label}</span>
						{hobby.note && <span className="hobby-note">{hobby.note}</span>}
					</li>
				))}
			</ul>
		</section>
	);
};

export default Hobbies;
