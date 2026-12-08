import { useState } from "react";
import { featuredPieces, Piece } from "../../data/content";

const LazyEmbed: React.FC<{ piece: Piece }> = ({ piece }) => {
	const [loaded, setLoaded] = useState(false);

	if (!piece.embed) return null;

	return (
		<div className="piece-embed">
			{loaded ? (
				<iframe
					title={piece.title}
					src={piece.embed.url}
					loading="lazy"
					allow="autoplay"
					frameBorder={0}
				/>
			) : (
				<button className="piece-embed-placeholder" onClick={() => setLoaded(true)}>
					▸ Play {piece.title}
				</button>
			)}
		</div>
	);
};

const Composition: React.FC = () => {
	return (
		<section id="music" className="section section-music">
			<div className="section-heading">
				<span className="section-number">04</span>
				<h2>Composition</h2>
			</div>

			{featuredPieces.length === 0 ? (
				<p className="music-placeholder">
					Selected pieces coming soon, in the meantime, hear more on{" "}
					<a className="inline-link" href="https://soundcloud.com/yunmamusic" target="_blank" rel="noopener noreferrer">
						SoundCloud
					</a>
					.
				</p>
			) : (
				<div className="piece-list">
					{featuredPieces.map((piece) => (
						<div className="piece-row" key={piece.title}>
							<div className="piece-meta">
								<h3 className="piece-title">{piece.title}</h3>
								<span className="piece-year">{piece.year}</span>
							</div>
							<p className="piece-description">{piece.description}</p>
							{piece.embed && <LazyEmbed piece={piece} />}
							{piece.link && (
								<a className="entry-link" href={piece.link.href} target="_blank" rel="noopener noreferrer">
									{piece.link.label} →
								</a>
							)}
						</div>
					))}
				</div>
			)}
		</section>
	);
};

export default Composition;
