import { Entry } from "../../data/content";

const EntryRow: React.FC<{ entry: Entry }> = ({ entry }) => {
	return (
		<div className="entry-row">
			<div className="entry-date">{entry.date}</div>
			<div className="entry-body">
				<h3 className="entry-title">{entry.title}</h3>
				<p className="entry-org">{entry.org}</p>
				{entry.summary && <p className="entry-summary">{entry.summary}</p>}

				{entry.image && (
					<img className="entry-image" src={entry.image.src} alt={entry.image.alt} loading="lazy" />
				)}

				{(entry.tags?.length || entry.link) && (
					<div className="entry-meta">
						{entry.tags?.map((tag) => (
							<span key={tag} className="entry-tag">
								{tag}
							</span>
						))}
						{entry.link && (
							<a className="entry-link" href={entry.link.href} target="_blank" rel="noopener noreferrer">
								{entry.link.label} →
							</a>
						)}
					</div>
				)}
			</div>
		</div>
	);
};

export default EntryRow;
