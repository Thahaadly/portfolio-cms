import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { TypeAnimation } from 'react-type-animation';
import AOS from 'aos';
import 'aos/dist/aos.css';
import heroPhoto from '../assets/fix.jpeg';
import fullstackIllustration from '../assets/react.svg';
import { resolveProjectImage } from '../utils/projectImageResolver';
import {
	FaBrain,
	FaChartPie,
	FaChartLine,
	FaCode,
	FaDatabase,
	FaExternalLinkAlt,
	FaGithub,
	FaImage,
	FaFolderOpen,
	FaInstagram,
	FaLaravel,
	FaPalette,
	FaPhp,
	FaPython,
	FaReact,
	FaRocket,
	FaTools,
} from 'react-icons/fa';
import { SiCodeigniter, SiMysql, SiTailwindcss } from 'react-icons/si';

const skillGroups = [
	{
		category: 'Data & Machine Learning',
		items: [
			{ name: 'Python', icon: FaPython },
			{ name: 'SQL', icon: FaDatabase },
			{ name: 'Machine Learning', icon: FaBrain },
			{ name: 'Data Analysis', icon: FaChartLine },
		],
	},
	{
		category: 'Web Development',
		items: [
			{ name: 'React JS', icon: FaReact },
			{ name: 'Laravel', icon: FaLaravel },
			{ name: 'CI4', icon: SiCodeigniter },
			{ name: 'Tailwind', icon: SiTailwindcss },
		],
	},
];

const colorThemes = {
	cyan: {
		bg: 'bg-slate-950',
		primary: 'text-cyan-400',
		bgGlow: 'bg-cyan-500/20',
		bgGlowSecondary: 'bg-cyan-400/12',
		bgGlowTertiary: 'bg-cyan-300/10',
		border: 'border-cyan-300/30',
		button: 'bg-cyan-400 hover:bg-cyan-300 text-slate-950',
		surface: 'bg-slate-900/60',
		navHover: 'hover:bg-cyan-400/15 hover:text-cyan-200',
		chip: 'border-cyan-300/35 bg-cyan-500/10 text-cyan-100',
		skillIcon: 'bg-cyan-500/10 text-cyan-300',
		skillHover: 'hover:border-cyan-300/55 hover:bg-slate-900/95',
		cardHover: 'hover:border-cyan-300/60 hover:shadow-[0_0_16px_rgba(34,211,238,0.36)]',
		socialHover: 'hover:border-cyan-300/60 hover:text-cyan-200',
		badge: 'border-cyan-300/30 bg-cyan-500/10 text-cyan-100',
		footerBg: 'bg-slate-950/80',
	},
	emerald: {
		bg: 'bg-zinc-950',
		primary: 'text-emerald-400',
		bgGlow: 'bg-emerald-500/20',
		bgGlowSecondary: 'bg-emerald-400/12',
		bgGlowTertiary: 'bg-emerald-300/10',
		border: 'border-emerald-300/30',
		button: 'bg-emerald-400 hover:bg-emerald-300 text-zinc-950',
		surface: 'bg-zinc-900/60',
		navHover: 'hover:bg-emerald-400/15 hover:text-emerald-200',
		chip: 'border-emerald-300/35 bg-emerald-500/10 text-emerald-100',
		skillIcon: 'bg-emerald-500/10 text-emerald-300',
		skillHover: 'hover:border-emerald-300/55 hover:bg-zinc-900/95',
		cardHover: 'hover:border-emerald-300/60 hover:shadow-[0_0_16px_rgba(52,211,153,0.36)]',
		socialHover: 'hover:border-emerald-300/60 hover:text-emerald-200',
		badge: 'border-emerald-300/30 bg-emerald-500/10 text-emerald-100',
		footerBg: 'bg-zinc-950/80',
	},
	amber: {
		bg: 'bg-slate-900',
		primary: 'text-amber-400',
		bgGlow: 'bg-amber-500/20',
		bgGlowSecondary: 'bg-amber-400/12',
		bgGlowTertiary: 'bg-amber-300/10',
		border: 'border-amber-300/30',
		button: 'bg-amber-400 hover:bg-amber-300 text-slate-900',
		surface: 'bg-slate-800/60',
		navHover: 'hover:bg-amber-400/15 hover:text-amber-200',
		chip: 'border-amber-300/35 bg-amber-500/10 text-amber-100',
		skillIcon: 'bg-amber-500/10 text-amber-300',
		skillHover: 'hover:border-amber-300/55 hover:bg-slate-800/95',
		cardHover: 'hover:border-amber-300/60 hover:shadow-[0_0_16px_rgba(251,191,36,0.34)]',
		socialHover: 'hover:border-amber-300/60 hover:text-amber-200',
		badge: 'border-amber-300/30 bg-amber-500/10 text-amber-100',
		footerBg: 'bg-slate-900/80',
	},
};



function normalizeTitle(title = '') {
	return title.trim().toLowerCase();
}

function mergeWithHomeProjects(apiProjects = []) {
	const map = new Map();

	

	for (const project of apiProjects) {
		map.set(normalizeTitle(project.title || ''), project);
	}

	return Array.from(map.values());
}

function getProjectMeta(title = '') {
	const normalizedTitle = title.toLowerCase();
	const projectSlug = title
		.toLowerCase()
		.replace(/[^a-z0-9\s-]/g, '')
		.trim()
		.replace(/\s+/g, '-')
		.replace(/-+/g, '-');
	const fallbackSlug = projectSlug || 'project-portfolio';

	if (normalizedTitle.includes('nlp') || normalizedTitle.includes('bencana')) {
		return {
			badges: [
				{ name: 'Python', icon: FaPython },
				{ name: 'XLM-RoBERTa', icon: FaBrain },
			],
			watermarkIcon: FaBrain,
			githubLink: `https://github.com/thahawafiq/${fallbackSlug}`,
			demoLink: `https://demo.thahawafiq.dev/${fallbackSlug}`,
		};
	}

	if (normalizedTitle.includes('web movie') || normalizedTitle.includes('tmovie')) {
		return {
			badges: [
				{ name: 'React JS', icon: FaReact },
				{ name: 'Movie Catalog', icon: FaCode },
			],
			watermarkIcon: FaReact,
			githubLink: `https://github.com/thahawafiq/${fallbackSlug}`,
			demoLink: `https://demo.thahawafiq.dev/${fallbackSlug}`,
		};
	}

	if (normalizedTitle.includes('shopping') || normalizedTitle.includes('clothing store')) {
		return {
			badges: [
				{ name: 'React JS', icon: FaReact },
				{ name: 'REST API', icon: FaDatabase },
			],
			watermarkIcon: FaDatabase,
			githubLink: `https://github.com/thahawafiq/${fallbackSlug}`,
			demoLink: `https://demo.thahawafiq.dev/${fallbackSlug}`,
		};
	}

	if (normalizedTitle.includes('react native') || normalizedTitle.includes('hotel booking')) {
		return {
			badges: [
				{ name: 'React Native', icon: FaReact },
				{ name: 'Android App', icon: FaRocket },
			],
			watermarkIcon: FaRocket,
			githubLink: `https://github.com/thahawafiq/${fallbackSlug}`,
			demoLink: `https://demo.thahawafiq.dev/${fallbackSlug}`,
		};
	}

	if (normalizedTitle.includes('covid news') || normalizedTitle.includes('web berita')) {
		return {
			badges: [
				{ name: 'React JS', icon: FaReact },
				{ name: 'News API', icon: FaChartLine },
			],
			watermarkIcon: FaChartLine,
			githubLink: `https://github.com/thahawafiq/${fallbackSlug}`,
			demoLink: `https://demo.thahawafiq.dev/${fallbackSlug}`,
		};
	}

	if (normalizedTitle.includes('portfolio pribadi')) {
		return {
			badges: [
				{ name: 'React JS', icon: FaReact },
				{ name: 'Personal Branding', icon: FaCode },
			],
			watermarkIcon: FaCode,
			githubLink: `https://github.com/thahawafiq/${fallbackSlug}`,
			demoLink: `https://demo.thahawafiq.dev/${fallbackSlug}`,
		};
	}

	if (normalizedTitle.includes('nba') || normalizedTitle.includes('clustering')) {
		return {
			badges: [
				{ name: 'Python', icon: FaPython },
				{ name: 'K-Means', icon: FaChartPie },
			],
			watermarkIcon: FaChartPie,
			githubLink: `https://github.com/thahawafiq/${fallbackSlug}`,
			demoLink: `https://demo.thahawafiq.dev/${fallbackSlug}`,
		};
	}

	if (normalizedTitle.includes('olist') || normalizedTitle.includes('otomotif')) {
		return {
			badges: [
				{ name: 'Python', icon: FaPython },
				{ name: 'Data Analysis', icon: FaChartLine },
			],
			watermarkIcon: FaChartLine,
			githubLink: `https://github.com/thahawafiq/${fallbackSlug}`,
			demoLink: `https://demo.thahawafiq.dev/${fallbackSlug}`,
		};
	}

	if (normalizedTitle.includes('arsip') || normalizedTitle.includes('bppks')) {
		return {
			badges: [
				{ name: 'PHP', icon: FaPhp },
				{ name: 'MySQL', icon: SiMysql },
				{ name: 'CI4', icon: SiCodeigniter },
			],
			watermarkIcon: FaDatabase,
			githubLink: `https://github.com/thahawafiq/${fallbackSlug}`,
			demoLink: `https://demo.thahawafiq.dev/${fallbackSlug}`,
		};
	}

	if (normalizedTitle.includes('react') || normalizedTitle.includes('portfolio')) {
		return {
			badges: [
				{ name: 'React JS', icon: FaReact },
				{ name: 'Laravel', icon: FaLaravel },
				{ name: 'Tailwind', icon: SiTailwindcss },
			],
			watermarkIcon: FaCode,
			githubLink: `https://github.com/thahawafiq/${fallbackSlug}`,
			demoLink: `https://demo.thahawafiq.dev/${fallbackSlug}`,
		};
	}

	return {
		badges: [{ name: 'Web Dev', icon: FaCode }],
		watermarkIcon: FaCode,
		githubLink: `https://github.com/thahawafiq/${fallbackSlug}`,
		demoLink: `https://demo.thahawafiq.dev/${fallbackSlug}`,
	};
}

function getProjectBadges(project) {
	if (project.tech_stack) {
		return project.tech_stack
			.split(',')
			.map((item) => item.trim())
			.filter(Boolean)
			.slice(0, 5);
	}

	const source = `${project.title || ''} ${project.description || ''}`.toLowerCase();
	const badges = [];

	if (source.includes('react')) badges.push('React JS');
	if (source.includes('laravel')) badges.push('Laravel');
	if (source.includes('tailwind')) badges.push('Tailwind CSS');
	if (source.includes('python')) badges.push('Python');
	if (source.includes('mysql')) badges.push('MySQL');

	return badges.length ? badges.slice(0, 3) : ['Web Dev'];
}

function ProjectVisual({ src, alt, className }) {
	const [hasError, setHasError] = useState(false);

	useEffect(() => {
		setHasError(false);
	}, [src]);

	if (!src || hasError) {
		return (
			<div className={`relative flex items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900 ${className}`}>
				<div className="flex flex-col items-center gap-1 text-slate-300">
					<FaImage className="text-xl" />
					<span className="text-[11px] font-medium tracking-wide">Preview not available</span>
				</div>
			</div>
		);
	}

	return <img src={src} alt={alt} className={className} onError={() => setHasError(true)} />;
}

function Home() {
	const navigate = useNavigate();
	const [theme, setTheme] = useState('cyan');
	const [projects, setProjects] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState('');
	const [showScrollTop, setShowScrollTop] = useState(false);
	const [activePortfolioTab, setActivePortfolioTab] = useState('projects');
	const activeTheme = colorThemes[theme];

	useEffect(() => {
		AOS.init({ duration: 700, once: false, easing: 'ease-out-quad', offset: 24, mirror: false });
		AOS.refreshHard();
	}, []);

	useEffect(() => {
		const handleScroll = () => {
			setShowScrollTop(window.scrollY > 280);
		};

		window.addEventListener('scroll', handleScroll, { passive: true });
		handleScroll();

		return () => {
			window.removeEventListener('scroll', handleScroll);
		};
	}, []);

	useEffect(() => {
		const fetchProjects = async () => {
    try {
        const response = await axios.get('http://127.0.0.1:8000/api/projects');
        const payload = Array.isArray(response.data) ? response.data : response.data?.data;
        setProjects(Array.isArray(payload) ? payload : []);
    } catch {
        setProjects([]);
        setError('Gagal memuat proyek dari API. Pastikan backend berjalan di 127.0.0.1:8000.');
    } finally {
        // INI YANG BIKIN TULISAN "Memuat data..." HILANG!
        setLoading(false); 
    }
};
		fetchProjects();
	}, []);

	const scrollToSection = (sectionId) => {
		document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
	};

	const cycleTheme = () => {
		setTheme((prev) => {
			if (prev === 'cyan') return 'emerald';
			if (prev === 'emerald') return 'amber';
			return 'cyan';
		});
	};

	return (
		<div className={`relative min-h-screen scroll-smooth overflow-x-hidden text-slate-100 ${activeTheme.bg}`}>
			<div className="pointer-events-none absolute inset-0">
				<div className={`absolute -left-24 top-20 h-72 w-72 rounded-full blur-3xl ${activeTheme.bgGlow}`} />
				<div className={`absolute right-0 top-1/3 h-80 w-80 rounded-full blur-3xl ${activeTheme.bgGlowSecondary}`} />
				<div className={`absolute bottom-0 left-1/3 h-72 w-72 rounded-full blur-3xl ${activeTheme.bgGlowTertiary}`} />
			</div>

			<header className={`sticky top-0 z-40 border-b border-white/10 backdrop-blur-xl ${activeTheme.bg}/75`}>
				<div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 md:px-10">
					<button
						type="button"
						onClick={() => scrollToSection('home')}
						className={`text-sm font-black tracking-[0.12em] transition ${activeTheme.primary}`}
					>
						THAHA WAFIQ
					</button>
					<nav className={`flex items-center gap-1 rounded-xl border border-white/10 p-1 ${activeTheme.surface}`}>
						{[
							{ label: 'Home', id: 'home' },
							{ label: 'About', id: 'about' },
							{ label: 'Portfolio', id: 'portfolio' },
							{ label: 'Contact', id: 'contact' },
						].map((menu) => (
							<button
								key={menu.id}
								type="button"
								onClick={() => scrollToSection(menu.id)}
								className={`rounded-lg px-3 py-1.5 text-xs font-semibold tracking-wide text-slate-300 transition md:text-sm ${activeTheme.navHover}`}
							>
								{menu.label}
							</button>
						))}
					</nav>
				</div>
			</header>

			<main className="relative mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 py-16 md:px-10">
				<section id="home" data-aos="fade-up" data-aos-delay="0" className={`flex flex-col items-center gap-10 rounded-3xl border border-slate-800/80 bg-gradient-to-br from-slate-900/90 via-slate-900/60 to-slate-950/60 px-8 py-14 shadow-[0_0_80px_rgba(14,165,233,0.12)] transition-all duration-700 lg:flex-row lg:items-start lg:justify-between lg:gap-16 lg:px-12 lg:py-20 ${activeTheme.border}`}>
					<div className="flex w-full flex-col items-center gap-5 text-center lg:w-1/2 lg:items-start lg:text-left">
						<p className={`inline-flex rounded-full border bg-white/5 px-4 py-1 text-xs font-medium tracking-[0.2em] uppercase ${activeTheme.border} ${activeTheme.primary}`}>
							Creative Studio Portfolio
						</p>
						<h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
							Fullstack Web Developer
						</h1>
						<div data-aos="fade-up" data-aos-delay="120" className="max-w-2xl text-sm leading-relaxed text-slate-300 md:text-base lg:text-lg">
							<TypeAnimation
								sequence={[
									'Seorang Fullstack Developer membangun aplikasi end-to-end, dari antarmuka pengguna yang interaktif hingga backend, database, dan API yang andal.',
								]}
								speed={58}
								repeat={0}
								wrapper="span"
							/>
						</div>

						<div className="mt-1 flex flex-wrap justify-center gap-2 lg:justify-start">
							{['React', 'Laravel', 'Tailwind', 'MySQL'].map((tag) => (
								<span
									key={tag}
									className={`rounded-full border px-3 py-1 text-xs font-semibold tracking-wide ${activeTheme.chip}`}
								>
									{tag}
								</span>
							))}
						</div>

						<div className="mt-2 flex items-center gap-3">
							<a
								href="https://instagram.com"
								target="_blank"
								rel="noreferrer"
								className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition duration-300 hover:scale-110 ${activeTheme.socialHover}`}
								aria-label="Instagram"
							>
								<FaInstagram className="text-lg" />
							</a>
							<a
								href="https://github.com"
								target="_blank"
								rel="noreferrer"
								className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition duration-300 hover:scale-110 ${activeTheme.socialHover}`}
								aria-label="GitHub"
							>
								<FaGithub className="text-lg" />
							</a>
						</div>

						<button
							type="button"
							onClick={() => scrollToSection('portfolio')}
							className={`inline-flex items-center rounded-xl px-6 py-3 text-sm font-semibold transition hover:translate-y-[-2px] ${activeTheme.button}`}
						>
							Lihat Proyek
						</button>
					</div>

					<div className="relative w-full max-w-sm flex justify-center lg:mt-6 lg:w-1/2 lg:max-w-xl lg:justify-end">
						<div className={`absolute -top-8 -right-6 -z-10 h-72 w-72 rounded-full blur-3xl ${activeTheme.bgGlow}`} />
						<div className={`relative rounded-3xl border p-6 shadow-[0_18px_70px_rgba(34,211,238,0.24)] ${activeTheme.border} ${activeTheme.surface}`}>
							<img
								src={fullstackIllustration}
								alt="Ilustrasi Fullstack"
								className="h-40 w-40 animate-floating object-contain drop-shadow-[0_0_20px_rgba(34,211,238,0.55)] md:h-52 md:w-52 lg:h-72 lg:w-72"
							/>
						</div>
					</div>
				</section>

				<section id="about" data-aos="fade-up" data-aos-delay="100" className="space-y-6 transition-all duration-700">
					<div className={`rounded-3xl border border-slate-800/80 p-7 md:p-9 ${activeTheme.surface} ${activeTheme.border}`}>
						<p className={`mb-3 text-xs font-semibold tracking-[0.2em] uppercase ${activeTheme.primary}`}>About Me</p>
						<div className="grid items-center gap-6 md:grid-cols-[1.35fr_0.9fr]">
							<p className="text-sm leading-relaxed text-slate-300 md:text-base">
								Saya Thaha Wafiq Adly, mahasiswa Ilmu Komputer ULM yang fokus pada Data Analytics, Machine Learning, dan Fullstack Development. Saya senang mengolah data menjadi insight bernilai, lalu mengubahnya menjadi aplikasi web yang fungsional dan mudah digunakan.
							</p>
							<div className="relative mx-auto w-full max-w-[230px]">
								<div className={`absolute -inset-2 rounded-2xl blur-lg ${activeTheme.bgGlow}`} />
								<img
									src={heroPhoto}
									alt="Foto About Thaha Wafiq"
									className={`relative h-56 w-full rounded-2xl border object-cover object-top shadow-[0_14px_38px_rgba(34,211,238,0.28)] ${activeTheme.border}`}
								/>
							</div>
						</div>
					</div>
				</section>

				<section id="portfolio" data-aos="fade-up" data-aos-delay="180" className="space-y-6 transition-all duration-700">
					<div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
						<h2 className="text-2xl font-bold text-white md:text-3xl">Portfolio</h2>
						<div className={`flex items-center gap-2 rounded-xl border border-white/10 p-1.5 ${activeTheme.surface}`}>
							<button
								type="button"
								onClick={() => setActivePortfolioTab('projects')}
								className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
									activePortfolioTab === 'projects'
										? `${activeTheme.border} bg-white/10 ${activeTheme.primary}`
										: `border border-transparent text-slate-300 hover:border-white/20 ${activeTheme.primary}`
								}`}
							>
								<FaFolderOpen className="text-sm" />
								Projects
							</button>
							<button
								type="button"
								onClick={() => setActivePortfolioTab('skills')}
								className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
									activePortfolioTab === 'skills'
										? `${activeTheme.border} bg-white/10 ${activeTheme.primary}`
										: `border border-transparent text-slate-300 hover:border-white/20 ${activeTheme.primary}`
								}`}
							>
								<FaTools className="text-sm" />
								Skills
							</button>
						</div>
					</div>

					<div key={activePortfolioTab} className="transition-all duration-300 ease-out">
						{activePortfolioTab === 'projects' ? (
							<>
								<div className="mb-2 flex items-center justify-between gap-4">
									{loading && <span className="text-sm text-slate-400">Memuat data...</span>}
								</div>

								{error && (
									<div className="rounded-xl border border-rose-400/40 bg-rose-500/10 p-4 text-sm text-rose-200">
										{error}
									</div>
								)}

								{!loading && !error && projects.length === 0 && (
									<div className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 text-slate-300">
										Belum ada proyek yang tersedia.
									</div>
								)}

								<div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
									{projects.map((project, index) => {
										const meta = getProjectMeta(project.title);
										const fallbackBadges = getProjectBadges(project).map((name) => ({ name, icon: FaCode }));
										const badges = meta.badges?.length ? meta.badges : fallbackBadges;
										const WatermarkIcon = meta.watermarkIcon || FaCode;
										const githubLink = project.link_github || meta.githubLink;
										const demoLink = project.link_demo || meta.demoLink;

										return (
											<article
												key={project.id ?? project.title}
												data-aos="fade-up"
												data-aos-delay={80 + (index % 6) * 70}
												className={`group relative flex h-full min-h-[420px] flex-col overflow-hidden rounded-2xl border border-slate-800 transition duration-300 hover:-translate-y-2 ${activeTheme.surface} ${activeTheme.cardHover}`}
											>
												<WatermarkIcon className="pointer-events-none absolute right-3 top-3 text-4xl text-white/12" />
												<ProjectVisual
													src={resolveProjectImage(project)}
													alt={project.title || 'Project image'}
													className="h-48 w-full rounded-t-xl object-cover"
												/>

												<div className="flex h-full flex-col p-5">
													<div className="mb-3 flex items-center justify-between">
														<span className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-wide text-slate-300">Project</span>
														<span className="text-xs text-slate-400">ID #{project.id}</span>
													</div>

													<h3 className="text-lg font-bold text-white transition group-hover:text-cyan-200">
														{project.title}
													</h3>
													<p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-300">
														{project.description || 'Deskripsi proyek belum tersedia.'}
													</p>

													<div className="mt-4 flex flex-wrap gap-2">
														{badges.map((badge) => (
															<span
																key={`${project.id}-${badge.name}`}
																className="inline-flex items-center gap-1.5 rounded-full border border-cyan-300/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium tracking-wide text-cyan-100"
															>
																<badge.icon className="text-[11px]" />
																{badge.name}
															</span>
														))}
													</div>

													<div className="mt-auto flex flex-wrap items-center justify-end gap-2 pt-5">
														<button
															type="button"
															onClick={() => navigate(`/projects/${project.id}`)}
															className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-cyan-300/60 hover:text-cyan-200"
														>
															<FaExternalLinkAlt className="text-[10px]" />
															Detail
														</button>
														<a
															href={project.link_demo || meta.demoLink}
															target="_blank"
															rel="noreferrer"
															className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-cyan-300/60 hover:text-cyan-200"
														>
															<FaRocket className="text-[10px]" />
															Demo
														</a>
														<a
															href={project.link_github || meta.githubLink}
															target="_blank"
															rel="noreferrer"
															className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-cyan-300/60 hover:text-cyan-200"
														>
															<FaGithub className="text-sm" />
															GitHub
														</a>
													</div>
												</div>
											</article>
										);
									})}
								</div>
							</>
						) : (
							<div className="grid gap-5 md:grid-cols-2">
								{skillGroups.map((group, groupIndex) => (
									<div
										key={group.category}
										data-aos="fade-up"
										data-aos-delay={140 + groupIndex * 90}
										className={`rounded-2xl border border-slate-800/90 p-5 ${activeTheme.surface} ${activeTheme.border}`}
									>
										<h3 className={`mb-4 text-sm font-semibold tracking-[0.12em] uppercase ${activeTheme.primary}`}>
											{group.category}
										</h3>
										<div className="grid gap-3">
											{group.items.map((skill, skillIndex) => {
												const SkillIcon = skill.icon;

												return (
													<div
														key={skill.name}
														data-aos="zoom-in-up"
														data-aos-delay={170 + groupIndex * 90 + skillIndex * 40}
														className={`group/skill flex items-center gap-3 rounded-xl border border-white/10 bg-slate-950/55 px-4 py-3 text-slate-100 transition ${activeTheme.skillHover}`}
													>
														<div className={`relative flex h-8 w-8 items-center justify-center rounded-lg ${activeTheme.skillIcon}`}>
															<FaCode className="absolute text-sm transition-all duration-300 group-hover/skill:-rotate-12 group-hover/skill:scale-75 group-hover/skill:opacity-0" />
															<SkillIcon className="absolute text-base opacity-0 transition-all duration-300 group-hover/skill:rotate-6 group-hover/skill:scale-110 group-hover/skill:opacity-100" />
														</div>
														<span className="font-medium tracking-wide text-slate-200 transition group-hover/skill:text-blue-200">
															{skill.name}
														</span>
													</div>
												);
											})}
										</div>
									</div>
								))}
							</div>
						)}
					</div>
				</section>

				<section id="contact" data-aos="fade-up" data-aos-delay="260" className="pb-8 transition-all duration-700">
					<div className={`rounded-3xl border bg-gradient-to-r from-cyan-500/15 via-blue-500/10 to-emerald-500/10 p-8 shadow-[0_0_60px_rgba(34,211,238,0.12)] md:p-10 ${activeTheme.border}`}>
						<p className={`text-sm tracking-[0.2em] uppercase ${activeTheme.primary}`}>Interactive Demo</p>
						<h2 className="mt-3 text-2xl font-black text-white md:text-3xl">
							Coba Langsung Sistem CMS Saya
						</h2>
						<div className="mt-5 space-y-2 text-sm text-slate-200 md:text-base">
							<p>
								<span className="font-semibold text-white">Email:</span> demo@thaha.com
							</p>
							<p>
								<span className="font-semibold text-white">Password:</span> password123
							</p>
						</div>
						<button
							type="button"
							onClick={() => navigate('/login')}
							className={`mt-7 inline-flex items-center rounded-xl border px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5 ${activeTheme.border} ${activeTheme.button}`}
						>
							Masuk ke Dashboard Admin
						</button>
					</div>
				</section>
			</main>

			<footer className={`relative z-10 border-t border-white/10 backdrop-blur-xl ${activeTheme.footerBg}`}>
				<div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-6 py-6 text-center text-xs text-slate-400 md:flex-row md:px-10 md:text-sm">
					<p>© {new Date().getFullYear()} Thaha Wafiq. All rights reserved.</p>
					<p>Contact: thahawafiq@email.com</p>
				</div>
			</footer>

			{showScrollTop && (
				<button
					type="button"
					onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
					className={`fixed bottom-6 right-[5.5rem] z-50 inline-flex h-12 w-12 items-center justify-center rounded-full border shadow-[0_12px_34px_rgba(34,211,238,0.45)] transition duration-300 hover:-translate-y-1 hover:scale-105 ${activeTheme.border} ${activeTheme.button}`}
					aria-label="Scroll ke atas"
				>
					<FaRocket className="text-lg" />
				</button>
			)}

			<button
				type="button"
				onClick={cycleTheme}
				className={`fixed bottom-6 right-6 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full border shadow-[0_12px_34px_rgba(34,211,238,0.35)] transition duration-300 hover:scale-105 active:animate-spin ${activeTheme.border} ${activeTheme.button}`}
				aria-label="Switch theme"
			>
				<FaPalette className="text-lg" />
			</button>
		</div>
	);
}

export default Home;
