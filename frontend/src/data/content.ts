export type Entry = {
	title: string;
	org: string;
	date: string;
	summary: string; // lead with what you built/found
	tags?: string[];
	link?: { label: string; href: string };
	image?: { src: string; alt: string };
};

export const hero = {
	name: "Yun Ma",
	roles: "Software Engineer · Composer",
	intro:
		"",
	links: [
		{ label: "Email", href: "mailto:michelle412ma@gmail.com" },
		{ label: "GitHub", href: "https://github.com/yunma-code" },
		{ label: "LinkedIn", href: "https://www.linkedin.com/in/yun-ma/" },
		// { label: "CV", href: "/resume.pdf" },
	],
};

export const internships: Entry[] = [
	{
		title: "AI Software Engineer Intern",
		org: "Tangify",
		date: "2025",
		summary:
			"Developed and deployed production-grade multi-agent AI systems for patent analysis and marketing automation, integrating LLMs, retrieval APIs, cloud infrastructure, and CI/CD pipelines.",
		tags: ["LangGraph", "Python", "REST API", "Docker", "Kubernetes"],
	},
	{
		title: "Audio AI Testing Engineer Intern",
		org: "ByteDance — SAMI (Speech, Audio & Music Intelligence) Lab",
		date: "2021",
		summary:
			"Developed unit and automated testing suites for speech and audio AI pipelines, improving testing coverage and reliability.",
		tags: ["Java", "Unit Testing", "Test Automation"],
	},
];

export const courseProjects: Entry[] = [
	{
		title: "MIDI-Trained Chord Recognition Model",
		org: "Independent research project",
		date: "2024",
		summary:
			"Built a hybrid CNN‑BiLSTM model for MIDI chord recognition that improved F1 by 5pp (0.79→0.84) over baseline by combining local harmonic pattern extraction with bidirectional temporal modeling, validated across 5 architectures (p < 0.01).",
		tags: ["PyTorch", "CNN", "BiLSTM", "mir_eval"],
		link: { label: "Repo", href: "https://github.com/yunma-code/MIDI-Trained-Chord-Recognition-Model" },
	},
	{
		title: "Canvas Web Application",
		org: "Course project",
		date: "2024",
		summary:
			"Built a Canvas-style LMS clone with modular content management, interactive quizzes, and user roles on a scalable Mongo-backed data layer.",
		tags: ["React", "TypeScript", "Redux", "MongoDB", "Spring Boot"],
		link: { label: "Repo", href: "https://github.com/yunma-code/canvas-react-webapp-project" },
		image: { src: "/images/canvas.png", alt: "Screenshot of the Canvas web application UI" },
	},
	{
		title: "LullAi — Personalized Audiobooks for Kids",
		org: "ElevenLabs × a16z Worldwide Hackathon",
		date: "2024",
		summary:
			"Built a storytelling app for parents to narrate personalized audiobooks for their kids using voice cloning and text-to-speech.",
		tags: ["Next.js", "Tailwind CSS", "Express", "ElevenLabs API"],
		link: { label: "Repo", href: "https://github.com/yunma-code/LullAi" },
		image: { src: "/images/lullai.png", alt: "Screenshot of the LullAi audiobook app" },
	},
	{
		title: "Aquarium Database Management System",
		org: "Course project",
		date: "2023",
		summary:
			"Built a Java GUI over a SQL database for full CRUD management of animals, staff, tanks, care tasks, and events.",
		tags: ["Java", "SQL", "Swing"],
		link: { label: "Repo", href: "https://github.com/yunma-code/Database-management-system-application" },
		image: { src: "/images/dbms.png", alt: "Screenshot of the Aquarium DBMS application" },
	},
	{
		title: "Task Management System",
		org: "Course project",
		date: "2023",
		summary:
			"Built a full-stack task manager with secure auth and REST APIs, deployed on AWS for scalability.",
		tags: ["Spring Boot", "MySQL", "Angular", "AWS"],
		image: { src: "/images/todo.png", alt: "Screenshot of the task management system" },
	},
	{
		title: "Canon Generator",
		org: "Personal project",
		date: "2022",
		summary:
			"Built a self-generating musical canon pairing Processing visuals with MaxMSP audio; mouse position transposes the melodic line in real time.",
		tags: ["Processing", "Max/MSP"],
		link: { label: "Repo", href: "https://github.com/yunma-code/canon-generator" },
		image: { src: "/images/Canon.png", alt: "Screenshot of the Canon Generator visualization" },
	},
];

export const coursework = [
	"Algorithms",
	"Database Management Systems",
	"Machine Learning",
	"Web Development",
	"Computer Systems",
	"Data Structures",
	"Cloud Computing",
];

export const skillGroups: { label: string; items: string[] }[] = [
	{
		label: "Full Stack",
		items: ["React", "TypeScript", "JavaScript", "Node.js", "Next.js", "REST APIs", "HTML/CSS", "MongoDB", "SQL", "WebGL", "Web Audio API", "Spring Boot"],
	},
	{
		label: "Machine Learning & AI",
		items: ["Python", "PyTorch", "scikit-learn", "NumPy", "Pandas", "LangGraph", "LangSmith", "Google ADK", "HuggingFace"],
	},
	{
		label: "Infrastructure & Data",
		items: ["AWS", "Docker", "Kubernetes", "CI/CD", "GCP", "Firebase", "Linux", "Git", "PostgreSQL", "MySQL"],
	},
];


export const researchExperience: Entry[] = [
	{
		title: "Research Software Engineer",
		org: "University of Michigan — Creative Coding Lab",
		date: "2025 – 2026",
		summary:
			"Developed real-time spatial audio features for Inviso, a browser-based 3D audio platform, using React, Web Audio API, Three.js, and WebGL. Improved audio playback and routing reliability; the platform supported 60+ students across 3 courses and was showcased at WAC 2025 and the Spaceout Ambisonics Festival 2025.",
		tags: [
			"React",
			"Web Audio API",
			"Three.js",
			"WebGL",
			"Firebase",
			"Spatial Audio",
		],
	},
];


export const researchProjects: Entry[] = [
	{
		title: "MIDI-Trained Chord Recognition Model",
		org: "Independent research",
		date: "2024",
		summary:
			"Applied CNN‑BiLSTM architectures to symbolic chord recognition, comparing 5 model families against a chroma-based baseline with statistically significant gains.",
		tags: ["PyTorch", "Music Information Retrieval"],
		link: { label: "Repo", href: "https://github.com/yunma-code/MIDI-Trained-Chord-Recognition-Model" },
	},
  {
    title: "Wearable Biosensor-Based Prediction of Aggression Episodes",
    org: "Northeastern University — Khoury College of Computer Sciences",
    date: "2026",
    summary:
      "Designed and evaluated deep learning models (TCN, PatchTST, and ShapeNet) for time-series classification to predict imminent aggression episodes in autistic youth using wearable biosensor data. Built a preprocessing and evaluation pipeline for physiological signals, addressed class imbalance, and explored model interpretability, achieving an AUROC of up to 0.756.",
    tags: [
      "Python",
      "PyTorch",
      "Time-Series Modeling",
      "Deep Learning",
      "Optuna",
      "Signal Processing",
    ],
		link: { label: "Repo", href: "https://github.com/ynwtnb/ASD_agg_deep_learning" },
  },
];

export type Piece = {
	title: string;
	year: string;
	description: string;
	link?: { label: string; href: string };
	embed?: { type: "soundcloud" | "youtube"; url: string };
};

// Add featured pieces here as they're ready — left empty for now.
export const featuredPieces: Piece[] = [];

export const aboutBio =
	"I'm a software engineer and composer with a background in computer science and music composition. I enjoy building full-stack software systems and AI infrastructure, while exploring new forms of musical expression and developing tools that connect creative practice with technology. My research interests lie in music technology, particularly Music Information Retrieval (MIR), audio machine learning, and interactive audio systems.";

export const education: Entry[] = [
	{ title: "MS, Computer Science", org: "Northeastern University", date: "2023 — 2026", summary: "" },
	{ title: "MM, Music Theory & Composition", org: "University of Michigan, Ann Arbor", date: "2021 — 2023", summary: "" },
	{ title: "BM, Music Theory & Composition", org: "Boston Conservatory at Berklee", date: "2017 — 2021", summary: "" },
];

export const hobbies: { label: string; note?: string }[] = [
	{ label: "Reading" },
	{ label: "Piano & cello" },
	{ label: "Chess" },
	{ label: "Time with my cat" },
];

export const contactLinks = [
	{ label: "Email", href: "mailto:ma.yun2@northeastern.edu" },
	{ label: "GitHub", href: "https://github.com/yunma-code" },
	{ label: "LinkedIn", href: "https://www.linkedin.com/in/yun-ma-4791a819b/" },
	{ label: "SoundCloud", href: "https://soundcloud.com/yunmamusic" },
];
