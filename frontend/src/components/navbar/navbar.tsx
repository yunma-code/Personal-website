import { useEffect, useState } from "react";
import "./navbar.css";

const LINKS = [
	{ id: "about", label: "About" },
	{ id: "work", label: "Work" },
	{ id: "research", label: "Research" },
	{ id: "music", label: "Music" },
	{ id: "contact", label: "Contact" },
];

const TopNav: React.FC = () => {
	const [open, setOpen] = useState(false);
	const [theme, setTheme] = useState<"light" | "dark">(() => {
		const saved = document.documentElement.getAttribute("data-theme");
		if (saved === "light" || saved === "dark") return saved;
		return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
	});

	const toggleTheme = () => {
		const next = theme === "dark" ? "light" : "dark";
		setTheme(next);
		document.documentElement.setAttribute("data-theme", next);
		try {
			localStorage.setItem("theme", next);
		} catch {}
	};

	const handleClick = (id: string) => (e: React.MouseEvent) => {
		e.preventDefault();
		document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
		setOpen(false);
	};

	// Close the mobile menu on escape for keyboard users.
	useEffect(() => {
		const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);

	return (
		<header className="top-nav">
			<div className="top-nav-inner">
				<a href="#top" className="top-nav-name" onClick={handleClick("top")}>
					Yun Ma
				</a>

				<button
					className="top-nav-toggle"
					aria-expanded={open}
					aria-controls="top-nav-links"
					aria-label="Toggle navigation menu"
					onClick={() => setOpen(!open)}
				>
					{open ? "Close" : "Menu"}
				</button>

				<nav id="top-nav-links" className={`top-nav-links ${open ? "is-open" : ""}`}>
					{LINKS.map((link) => (
						<a key={link.id} href={`#${link.id}`} onClick={handleClick(link.id)}>
							{link.label}
						</a>
					))}
					<a href="/resume.pdf" className="top-nav-cv">
						CV
					</a>
				</nav>

				<button
					className="theme-toggle"
					onClick={toggleTheme}
					aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
				>
					{theme === "dark" ? "Light" : "Dark"}
				</button>
			</div>
		</header>
	);
};

export default TopNav;
